import { useState, useEffect } from 'react'
import { Plus, X, Edit2, Trash2, User, Tag, MoreVertical, GripVertical } from 'lucide-react'
import { taskManagementAPI } from './api'

export default function TaskManagementBoard({ team, currentUser, users }) {
  const [columns, setColumns] = useState([])
  const [cards, setCards] = useState([])
  const [labels, setLabels] = useState([])
  const [loading, setLoading] = useState(true)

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

  const [draggedCard, setDraggedCard] = useState(null)
  const [draggedOverColumn, setDraggedOverColumn] = useState(null)

  // Column drag state
  const [draggedColumn, setDraggedColumn] = useState(null)
  const [draggedOverColumnId, setDraggedOverColumnId] = useState(null)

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
      setColumns(columnsData)
      setCards(cardsData)
    } catch (error) {
      console.error('Veri yüklenemedi:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateColumn = async () => {
    if (!newColumnTitle.trim()) return

    try {
      await taskManagementAPI.createColumn(team.id, newColumnTitle, newColumnColor)
      setNewColumnTitle('')
      setNewColumnColor('#3B82F6')
      setShowNewColumnModal(false)
      loadData()
    } catch (error) {
      alert('Kolon oluşturulamadı: ' + error.message)
    }
  }

  const handleDeleteColumn = async (columnId) => {
    if (!confirm('Bu kolonu ve içindeki tüm kartları silmek istediğinize emin misiniz?')) return

    try {
      await taskManagementAPI.deleteColumn(columnId)
      loadData()
    } catch (error) {
      alert('Kolon silinemedi: ' + error.message)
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
      setNewCardAssignee('')
      setShowNewCardModal(false)
      loadData()
    } catch (error) {
      alert('Kart oluşturulamadı: ' + error.message)
    }
  }

  const handleUpdateCard = async () => {
    if (!editingCard || !editingCard.title.trim()) return

    try {
      await taskManagementAPI.updateCard(editingCard.id, {
        title: editingCard.title,
        description: editingCard.description,
        assigned_to: editingCard.assigned_to || null
      })
      setShowEditCardModal(false)
      setEditingCard(null)
      loadData()
    } catch (error) {
      alert('Kart güncellenemedi: ' + error.message)
    }
  }

  const handleDeleteCard = async (cardId) => {
    if (!confirm('Bu kartı silmek istediğinize emin misiniz?')) return

    try {
      await taskManagementAPI.deleteCard(cardId)
      loadData()
    } catch (error) {
      alert('Kart silinemedi: ' + error.message)
    }
  }

  const handleDragStart = (card) => {
    setDraggedCard(card)
  }

  const handleDragOver = (e, columnId) => {
    e.preventDefault()
    setDraggedOverColumn(columnId)
  }

  const handleDrop = async (e, columnId) => {
    e.preventDefault()

    if (!draggedCard || draggedCard.column_id === columnId) {
      setDraggedCard(null)
      setDraggedOverColumn(null)
      return
    }

    try {
      const cardsInColumn = cards.filter(c => c.column_id === columnId)
      const newPosition = cardsInColumn.length

      await taskManagementAPI.moveCard(draggedCard.id, columnId, newPosition)
      loadData()
    } catch (error) {
      alert('Kart taşınamadı: ' + error.message)
    } finally {
      setDraggedCard(null)
      setDraggedOverColumn(null)
    }
  }

  // Column drag handlers
  const handleColumnDragStart = (column) => {
    setDraggedColumn(column)
  }

  const handleColumnDragOver = (e, columnId) => {
    e.preventDefault()
    if (draggedColumn && draggedColumn.id !== columnId) {
      setDraggedOverColumnId(columnId)
    }
  }

  const handleColumnDrop = async (e, targetColumnId) => {
    e.preventDefault()

    if (!draggedColumn || draggedColumn.id === targetColumnId) {
      setDraggedColumn(null)
      setDraggedOverColumnId(null)
      return
    }

    try {
      // Optimistic update: reorder columns in UI immediately
      const draggedIndex = columns.findIndex(c => c.id === draggedColumn.id)
      const targetIndex = columns.findIndex(c => c.id === targetColumnId)

      const reorderedColumns = [...columns]
      const [removed] = reorderedColumns.splice(draggedIndex, 1)
      reorderedColumns.splice(targetIndex, 0, removed)

      // Update positions
      const updatedColumns = reorderedColumns.map((col, index) => ({
        ...col,
        position: index
      }))

      setColumns(updatedColumns)

      // Update in database
      await Promise.all(
        updatedColumns.map(col =>
          taskManagementAPI.updateColumn(col.id, { position: col.position })
        )
      )
    } catch (error) {
      alert('Kolon taşınamadı: ' + error.message)
      loadData() // Reload on error
    } finally {
      setDraggedColumn(null)
      setDraggedOverColumnId(null)
    }
  }

  const getUserById = (userId) => users?.find(u => u.id === userId)
  const getCardsByColumn = (columnId) => cards.filter(card => card.column_id === columnId)

  if (!isMember) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Takım üyesi olmanız gerekiyor</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-500 mt-4">Yükleniyor...</p>
      </div>
    )
  }

  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Görev Panosu</h2>
        <button
          onClick={() => setShowNewColumnModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all shadow-md font-medium"
        >
          <Plus className="w-5 h-5" />
          <span>Yeni Kolon</span>
        </button>
      </div>

      <div className="flex space-x-4 overflow-x-auto pb-4">
        {columns.map(column => (
          <div
            key={column.id}
            draggable={true}
            onDragStart={() => handleColumnDragStart(column)}
            onDragOver={(e) => {
              handleColumnDragOver(e, column.id)
              handleDragOver(e, column.id) // Keep card drop functionality
            }}
            onDrop={(e) => {
              handleColumnDrop(e, column.id)
              handleDrop(e, column.id) // Keep card drop functionality
            }}
            onDragEnd={() => {
              setDraggedColumn(null)
              setDraggedOverColumnId(null)
            }}
            className={`flex-shrink-0 w-80 transition-all ${draggedColumn?.id === column.id ? 'opacity-50 cursor-grabbing' : 'cursor-grab'
              } ${draggedOverColumnId === column.id && draggedColumn ? 'ring-4 ring-blue-400 ring-opacity-50' : ''
              }`}
          >
            <div
              className="rounded-lg p-4 h-full"
              style={{ backgroundColor: `${column.color}15` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" title="Kolonu sürükle" />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <h3 className="font-bold text-gray-900">{column.title}</h3>
                  <span className="text-sm text-gray-500">
                    {getCardsByColumn(column.id).length}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => {
                      setSelectedColumnId(column.id)
                      setShowNewCardModal(true)
                    }}
                    className="p-1 hover:bg-white rounded transition-colors"
                    title="Kart Ekle"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteColumn(column.id)}
                    className="p-1 hover:bg-white rounded transition-colors"
                    title="Kolonu Sil"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 min-h-[200px]">
                {getCardsByColumn(column.id).map(card => {
                  const assignedUser = card.assigned_to ? getUserById(card.assigned_to) : null

                  return (
                    <div
                      key={card.id}
                      draggable={!draggedColumn}
                      onDragStart={(e) => {
                        if (draggedColumn) {
                          e.preventDefault()
                          return
                        }
                        handleDragStart(card)
                      }}
                      className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-move border-2 border-transparent hover:border-blue-300"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 flex-1">{card.title}</h4>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => {
                              setEditingCard(card)
                              setShowEditCardModal(true)
                            }}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 className="w-3 h-3 text-gray-500" />
                          </button>
                          <button
                            onClick={() => handleDeleteCard(card.id)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Trash2 className="w-3 h-3 text-red-500" />
                          </button>
                        </div>
                      </div>

                      {card.description && (
                        <p className="text-sm text-gray-600 mb-3">{card.description}</p>
                      )}

                      {assignedUser && (
                        <div className="flex items-center space-x-2 mt-3">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {assignedUser.username[0].toUpperCase()}
                          </div>
                          <span className="text-xs text-gray-600">{assignedUser.username}</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showNewColumnModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Yeni Kolon</h3>
              <button onClick={() => setShowNewColumnModal(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kolon Başlığı
                </label>
                <input
                  type="text"
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  placeholder="Örn: Yapılacak"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Renk
                </label>
                <input
                  type="color"
                  value={newColumnColor}
                  onChange={(e) => setNewColumnColor(e.target.value)}
                  className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
                />
              </div>

              <button
                onClick={handleCreateColumn}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-bold"
              >
                Oluştur
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewCardModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Yeni Görev</h3>
              <button onClick={() => setShowNewCardModal(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Görev Başlığı
                </label>
                <input
                  type="text"
                  value={newCardTitle}
                  onChange={(e) => setNewCardTitle(e.target.value)}
                  placeholder="Görev başlığı"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Açıklama
                </label>
                <textarea
                  value={newCardDescription}
                  onChange={(e) => setNewCardDescription(e.target.value)}
                  placeholder="Görev açıklaması..."
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Atanan Kişi
                </label>
                <select
                  value={newCardAssignee}
                  onChange={(e) => setNewCardAssignee(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Seçiniz...</option>
                  {team.members?.map(memberId => {
                    const user = getUserById(memberId)
                    return user ? (
                      <option key={user.id} value={user.id}>
                        {user.username}
                      </option>
                    ) : null
                  })}
                </select>
              </div>

              <button
                onClick={handleCreateCard}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-bold"
              >
                Oluştur
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditCardModal && editingCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Görevi Düzenle</h3>
              <button onClick={() => setShowEditCardModal(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Görev Başlığı
                </label>
                <input
                  type="text"
                  value={editingCard.title}
                  onChange={(e) => setEditingCard({ ...editingCard, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Açıklama
                </label>
                <textarea
                  value={editingCard.description || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, description: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Atanan Kişi
                </label>
                <select
                  value={editingCard.assigned_to || ''}
                  onChange={(e) => setEditingCard({ ...editingCard, assigned_to: e.target.value ? parseInt(e.target.value) : null })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Seçiniz...</option>
                  {team.members?.map(memberId => {
                    const user = getUserById(memberId)
                    return user ? (
                      <option key={user.id} value={user.id}>
                        {user.username}
                      </option>
                    ) : null
                  })}
                </select>
              </div>

              <button
                onClick={handleUpdateCard}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-bold"
              >
                Güncelle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
