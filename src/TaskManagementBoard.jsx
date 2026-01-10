import { useState, useEffect, useRef } from 'react'
import { Plus, X, Edit2, Trash2, User, Tag, MoreVertical, GripVertical, Move } from 'lucide-react'
import { taskManagementAPI } from './api'

export default function TaskManagementBoard({ team, currentUser, users }) {
  const [columns, setColumns] = useState([])
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)

  // Modals state
  const [showNewColumnModal, setShowNewColumnModal] = useState(false)
  const [showNewCardModal, setShowNewCardModal] = useState(false)
  const [showEditCardModal, setShowEditCardModal] = useState(false)
  const [newColumnTitle, setNewColumnTitle] = useState('')
  const [newColumnColor, setNewColumnColor] = useState('#3B82F6')
  const [selectedColumnId, setSelectedColumnId] = useState(null)
  const [newCardTitle, setNewCardTitle] = useState('')
  const [newCardDescription, setNewCardDescription] = useState('')
  const [newCardAssignee, setNewCardAssignee] = useState('')
  const [editingCard, setEditingCard] = useState(null)

  // Canvas State
  const [viewport, setViewport] = useState({ x: 0, y: 0, scale: 1 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })

  // Drag State
  const [draggedColumnId, setDraggedColumnId] = useState(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [initialColPos, setInitialColPos] = useState({ x: 0, y: 0 })

  // Card Drag State
  const [draggedCard, setDraggedCard] = useState(null)
  const [draggedOverColumnId, setDraggedOverColumnId] = useState(null)

  const containerRef = useRef(null)
  const isMember = team.createdBy === currentUser?.id || team.members?.includes(currentUser?.id)

  useEffect(() => {
    if (isMember) {
      loadData()
    }
  }, [team.id, isMember])

  const loadData = async () => {
    try {
      setLoading(true)
      const [columnsData, cardsData] = await Promise.all([
        taskManagementAPI.getColumns(team.id),
        taskManagementAPI.getCards(team.id)
      ])

      // Initialize positions: If x is 0, it means it's a new or unpositioned column, so scatter it.
      const initializedColumns = columnsData.map((col, index) => ({
        ...col,
        x: col.x || (index * 350 + 50), // 0 ise (falsey) dağıt
        y: col.y || 50
      }))

      setColumns(initializedColumns)
      setCards(cardsData)
    } catch (error) {
      console.error('Veri yüklenemedi:', error)
    } finally {
      setLoading(false)
    }
  }

  // Canvas Pan Handlers
  const scrollToColumn = (columnId) => {
    const col = columns.find(c => String(c.id) === String(columnId))
    if (!col || !containerRef.current) return

    const containerWidth = containerRef.current.clientWidth
    const containerHeight = containerRef.current.clientHeight
    const colWidth = 320 // w-80

    setViewport({
      ...viewport,
      x: (containerWidth / 2) - ((col.x + colWidth / 2) * viewport.scale),
      y: (containerHeight / 2) - ((col.y + 100) * viewport.scale)
    })
  }

  const handleMouseDown = (e) => {
    // Middle mouse or Space + Left Click to pan
    if (e.button === 1 || (e.button === 0 && e.target === containerRef.current)) {
      e.preventDefault()
      setIsPanning(true)
      setPanStart({ x: e.clientX - viewport.x, y: e.clientY - viewport.y })
    }
  }

  const handleMouseMove = (e) => {
    if (isPanning) {
      e.preventDefault()
      setViewport({
        ...viewport,
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      })
    } else if (draggedColumnId) {
      e.preventDefault()
      const deltaX = (e.clientX - dragStart.x) / viewport.scale
      const deltaY = (e.clientY - dragStart.y) / viewport.scale

      setColumns(columns.map(col =>
        col.id === draggedColumnId
          ? { ...col, x: initialColPos.x + deltaX, y: initialColPos.y + deltaY }
          : col
      ))
    }
  }

  const handleMouseUp = async () => {
    if (isPanning) {
      setIsPanning(false)
    } else if (draggedColumnId) {
      // Save new position
      const col = columns.find(c => c.id === draggedColumnId)
      if (col) {
        try {
          const roundedX = Math.round(col.x)
          const roundedY = Math.round(col.y)
          await taskManagementAPI.updateColumn(col.id, { x: roundedX, y: roundedY })
        } catch (error) {
          console.error('Pozisyon kaydedilemedi:', error)
        }
      }
      setDraggedColumnId(null)
    }
  }

  const handleWheel = (e) => {
    if (e.ctrlKey) {
      e.preventDefault()
      const zoomSensitivity = 0.001
      const newScale = Math.min(Math.max(0.1, viewport.scale - e.deltaY * zoomSensitivity), 5)
      setViewport({ ...viewport, scale: newScale })
    } else {
      // Regular scroll pans the view
      setViewport({
        ...viewport,
        x: viewport.x - e.deltaX,
        y: viewport.y - e.deltaY
      })
    }
  }

  // Column Drag Handlers
  const handleColumnDragStart = (e, col) => {
    e.stopPropagation()
    setDraggedColumnId(col.id)
    setDragStart({ x: e.clientX, y: e.clientY })
    setInitialColPos({ x: col.x, y: col.y })
  }

  // Card Drag Handlers (Simplified for Canvas)
  const handleCardDragStart = (e, card) => {
    e.stopPropagation()
    setDraggedCard(card)
  }

  const handleCardDrop = async (e, targetColumnId) => {
    e.preventDefault()
    e.stopPropagation()
    if (!draggedCard) return

    try {
      // Optimistic update
      setCards(cards.map(c => c.id === draggedCard.id ? { ...c, column_id: targetColumnId } : c))

      await taskManagementAPI.moveCard(draggedCard.id, targetColumnId, 0) // Position 0 for now
      setDraggedCard(null)
      setDraggedOverColumnId(null)
    } catch (error) {
      alert('Kart taşınamadı: ' + error.message)
      loadData()
    }
  }

  // CRUD Operations
  const handleCreateColumn = async () => {
    if (!newColumnTitle.trim()) return
    try {
      // Create at center of viewport
      const centerX = (-viewport.x + window.innerWidth / 2) / viewport.scale
      const centerY = (-viewport.y + window.innerHeight / 2) / viewport.scale

      await taskManagementAPI.createColumn(team.id, newColumnTitle, newColumnColor, centerX, centerY)
      // Note: API should handle x/y creation or we update it after
      // For now, reloadData will place it at default or we can update it immediately
      setNewColumnTitle('')
      setShowNewColumnModal(false)
      loadData()
    } catch (error) {
      alert('Hata: ' + error.message)
    }
  }

  const handleDeleteColumn = async (columnId) => {
    if (!confirm('Silmek istediğinize emin misiniz?')) return
    try {
      await taskManagementAPI.deleteColumn(columnId)
      setColumns(columns.filter(c => c.id !== columnId))
    } catch (error) {
      alert('Hata: ' + error.message)
    }
  }

  const handleCreateCard = async () => {
    if (!newCardTitle.trim() || !selectedColumnId) return
    try {
      await taskManagementAPI.createCard(
        selectedColumnId,
        team.id,
        newCardTitle,
        newCardDescription,
        newCardAssignee || null,
        currentUser.id
      )
      setNewCardTitle('')
      setNewCardDescription('')
      setShowNewCardModal(false)
      loadData()
    } catch (error) {
      alert('Hata: ' + error.message)
    }
  }

  const handleDeleteCard = async (cardId) => {
    if (!confirm('Kartı silmek istediğinize emin misiniz?')) return
    try {
      await taskManagementAPI.deleteCard(cardId)
      setCards(cards.filter(c => c.id !== cardId))
    } catch (error) {
      alert('Hata: ' + error.message)
    }
  }

  const getCardsByColumn = (columnId) => cards.filter(card => card.column_id === columnId)
  const getUserById = (userId) => users?.find(u => u.id === userId)

  if (!isMember) return <div className="p-8 text-center text-gray-500">Yetkiniz yok</div>
  if (loading) return <div className="p-8 text-center">Yükleniyor...</div>

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">
      {/* Toolbar */}
      <div className="bg-white border-b px-4 py-2 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center space-x-4">
          <h2 className="font-bold text-lg">Sonsuz Pano</h2>
          <div className="text-xs text-gray-500">
            Boş alana tıklayıp sürükleyerek gezinin • Ctrl + Tekerlek ile Zoom
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <select
            onChange={(e) => {
              scrollToColumn(e.target.value)
              e.target.value = "" // Reset selection
            }}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded border-none outline-none cursor-pointer focus:ring-2 focus:ring-blue-500"
            defaultValue=""
          >
            <option value="" disabled>Kolona Git...</option>
            {columns.map(col => (
              <option key={col.id} value={col.id}>{col.title}</option>
            ))}
          </select>
          <button
            onClick={() => setShowNewColumnModal(true)}
            className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Kolon Ekle</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={containerRef}
        className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: `${20 * viewport.scale}px ${20 * viewport.scale}px`,
          backgroundPosition: `${viewport.x}px ${viewport.y}px`
        }}
      >
        <div
          className="absolute origin-top-left will-change-transform"
          style={{
            transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
          }}
        >
          {columns.map(column => (
            <div
              key={column.id}
              className="absolute w-80 bg-white rounded-xl shadow-lg flex flex-col transition-shadow hover:shadow-xl"
              style={{
                left: column.x,
                top: column.y,
                zIndex: draggedColumnId === column.id ? 10 : 1,
                borderTop: `4px solid ${column.color}`
              }}
              onDragOver={(e) => {
                e.preventDefault()
                setDraggedOverColumnId(column.id)
              }}
              onDrop={(e) => handleCardDrop(e, column.id)}
            >
              {/* Column Header */}
              <div
                className="p-3 border-b flex items-center justify-between cursor-move bg-gray-50 rounded-t-lg select-none"
                onMouseDown={(e) => handleColumnDragStart(e, column)}
              >
                <div className="flex items-center space-x-2">
                  <GripVertical className="w-4 h-4 text-gray-400" />
                  <h3 className="font-bold text-gray-800">{column.title}</h3>
                  <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                    {getCardsByColumn(column.id).length}
                  </span>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => {
                      setSelectedColumnId(column.id)
                      setShowNewCardModal(true)
                    }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-500"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteColumn(column.id)}
                    className="p-1 hover:bg-red-100 hover:text-red-500 rounded text-gray-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cards Container */}
              <div className="p-3 space-y-3 min-h-[100px]">
                {getCardsByColumn(column.id).map(card => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={(e) => handleCardDragStart(e, card)}
                    className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm hover:border-blue-300 cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{card.title}</h4>
                      <button
                        onClick={() => handleDeleteCard(card.id)}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    {card.description && (
                      <p className="text-xs text-gray-500 mb-2 line-clamp-2">{card.description}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      {card.assigned_to && (
                        <div className="flex items-center space-x-1">
                          <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                            {getUserById(card.assigned_to)?.username.charAt(0)}
                          </div>
                        </div>
                      )}
                      <button
                        onClick={() => {
                          setEditingCard(card)
                          setShowEditCardModal(true)
                        }}
                        className="text-gray-400 hover:text-blue-500 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals (New Column / New Card) */}
      {showNewColumnModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="text-lg font-bold mb-4">Yeni Kolon Ekle</h3>
            <input
              type="text"
              value={newColumnTitle}
              onChange={(e) => setNewColumnTitle(e.target.value)}
              placeholder="Kolon Başlığı"
              className="w-full px-4 py-2 border rounded-lg mb-4"
              autoFocus
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowNewColumnModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                İptal
              </button>
              <button
                onClick={handleCreateColumn}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Oluştur
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewCardModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="text-lg font-bold mb-4">Yeni Kart Ekle</h3>
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              placeholder="Kart Başlığı"
              className="w-full px-4 py-2 border rounded-lg mb-3"
              autoFocus
            />
            <textarea
              value={newCardDescription}
              onChange={(e) => setNewCardDescription(e.target.value)}
              placeholder="Açıklama (opsiyonel)"
              className="w-full px-4 py-2 border rounded-lg mb-4 h-24 resize-none"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowNewCardModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                İptal
              </button>
              <button
                onClick={handleCreateCard}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Ekle
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditCardModal && editingCard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="text-lg font-bold mb-4">Kartı Düzenle</h3>
            <input
              type="text"
              value={editingCard.title}
              onChange={(e) => setEditingCard({ ...editingCard, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-3"
            />
            <textarea
              value={editingCard.description || ''}
              onChange={(e) => setEditingCard({ ...editingCard, description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-4 h-24 resize-none"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowEditCardModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                İptal
              </button>
              <button
                onClick={async () => {
                  try {
                    // Update API call would go here
                    // For now just update local state
                    setCards(cards.map(c => c.id === editingCard.id ? editingCard : c))
                    setShowEditCardModal(false)
                  } catch (error) {
                    alert('Hata: ' + error.message)
                  }
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
