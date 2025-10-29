import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Trash2, AlertTriangle, Image, Palette, Shield, Info, Code, Bell, UserCheck, UserX, Eye, Check } from 'lucide-react'
import { teamAPI, teamLandingPageAPI } from './api'

export default function TeamSettingsPage({ team, currentUser, users, onBack, onUpdate, onDelete }) {
  const [activeTab, setActiveTab] = useState('general')
  const [joinRequests, setJoinRequests] = useState([])
  const [html, setHtml] = useState('')
  const [css, setCss] = useState('')
  const [js, setJs] = useState('')
  const [isLandingPageActive, setIsLandingPageActive] = useState(false)
  const [landingPageTab, setLandingPageTab] = useState('html')
  
  const [formData, setFormData] = useState({
    name: team.name || '',
    number: team.number || '',
    description: team.description || '',
    logo_url: team.logo_url || '',
    primary_color: team.primary_color || '#3B82F6',
    secondary_color: team.secondary_color || '#8B5CF6',
    is_public: team.is_public !== false
  })
  
  const [saving, setSaving] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [message, setMessage] = useState('')

  const isOwner = team.createdBy === currentUser?.id

  useEffect(() => {
    if (isOwner) {
      loadJoinRequests()
      loadLandingPage()
    }
  }, [])

  const loadJoinRequests = async () => {
    try {
      const requests = await teamAPI.getJoinRequests(team.id)
      setJoinRequests(requests)
    } catch (error) {
      console.error('Join requests yüklenemedi:', error)
    }
  }

  const loadLandingPage = async () => {
    try {
      const data = await teamLandingPageAPI.get(team.id)
      if (data) {
        setHtml(data.html_content || '')
        setCss(data.css_content || '')
        setJs(data.js_content || '')
        setIsLandingPageActive(data.is_active || false)
      }
    } catch (error) {
      console.error('Landing page yüklenemedi:', error)
    }
  }

  const handleApproveRequest = async (requestId) => {
    try {
      await teamAPI.approveJoinRequest(requestId, team.id, currentUser.id)
      await loadJoinRequests()
      setMessage('✅ İstek onaylandı!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    }
  }

  const handleRejectRequest = async (requestId) => {
    try {
      await teamAPI.rejectJoinRequest(requestId)
      await loadJoinRequests()
      setMessage('✅ İstek reddedildi')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    }
  }

  const handleSaveLandingPage = async () => {
    try {
      setSaving(true)
      await teamLandingPageAPI.upsert(team.id, {
        html,
        css,
        js,
        isActive: isLandingPageActive
      })
      setMessage('✅ Karşılama sayfası kaydedildi!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleToggleLandingPageActive = async () => {
    try {
      const newStatus = !isLandingPageActive
      await teamLandingPageAPI.toggleActive(team.id, newStatus)
      setIsLandingPageActive(newStatus)
      setMessage(newStatus ? '✅ Aktif edildi!' : '⚠️ Devre dışı bırakıldı')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    }
  }

  const getUserById = (userId) => users?.find(u => u.id === userId)

  const handleSaveGeneral = async () => {
    try {
      setSaving(true)
      setMessage('')
      
      await teamAPI.update(team.id, {
        name: formData.name,
        number: parseInt(formData.number),
        description: formData.description,
        logo_url: formData.logo_url,
        primary_color: formData.primary_color,
        secondary_color: formData.secondary_color,
        is_public: formData.is_public
      })
      
      setMessage('✅ Değişiklikler kaydedildi!')
      setTimeout(() => {
        onUpdate()
        window.location.reload()
      }, 1500)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (deleteConfirmText !== team.name) {
      alert('Takım adını doğru yazmadınız!')
      return
    }

    try {
      await teamAPI.delete(team.id)
      setShowDeleteModal(false)
      onDelete()
    } catch (error) {
      alert('Takım silinemedi: ' + error.message)
    }
  }

  const getPreviewContent = () => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { margin: 0; padding: 20px; font-family: system-ui, -apple-system, sans-serif; }
            ${css}
          </style>
        </head>
        <body>
          ${html}
          <script>
            ${js}
          </script>
        </body>
      </html>
    `
  }

  if (!isOwner) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erişim Engellendi</h2>
          <p className="text-gray-600 mb-6">
            Sadece takım kurucusu ayarları düzenleyebilir.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
          >
            Geri Dön
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold">Takım Ayarları</h1>
                <p className="text-sm text-blue-100">{team.name} - #{team.number}</p>
              </div>
            </div>
            
            {message && (
              <span className="px-4 py-2 bg-white bg-opacity-20 rounded-lg text-sm font-medium">
                {message}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-xl shadow-lg p-2 flex space-x-2">
          <button
            onClick={() => setActiveTab('general')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'general'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Info className="w-5 h-5" />
            <span>Genel</span>
          </button>
          <button
            onClick={() => setActiveTab('landing')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'landing'
                ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Code className="w-5 h-5" />
            <span>Karşılama</span>
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'requests'
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Bell className="w-5 h-5" />
            <span>İstekler</span>
            {joinRequests.length > 0 && (
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                {joinRequests.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {/* GENERAL TAB */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📝 Temel Bilgiler</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Takım Adı</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Takım Numarası</label>
                  <input
                    type="number"
                    value={formData.number}
                    onChange={(e) => setFormData({...formData, number: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Logo & Colors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🖼️ Logo</h3>
                <input
                  type="url"
                  value={formData.logo_url}
                  onChange={(e) => setFormData({...formData, logo_url: e.target.value})}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {formData.logo_url && (
                  <img
                    src={formData.logo_url}
                    alt="Logo"
                    className="mt-4 w-32 h-32 object-contain bg-gray-50 rounded-lg border"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🎨 Renkler</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.primary_color}
                      onChange={(e) => setFormData({...formData, primary_color: e.target.value})}
                      className="w-12 h-12 rounded border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.primary_color}
                      onChange={(e) => setFormData({...formData, primary_color: e.target.value})}
                      className="flex-1 px-3 py-2 border rounded font-mono text-sm"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.secondary_color}
                      onChange={(e) => setFormData({...formData, secondary_color: e.target.value})}
                      className="w-12 h-12 rounded border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.secondary_color}
                      onChange={(e) => setFormData({...formData, secondary_color: e.target.value})}
                      className="flex-1 px-3 py-2 border rounded font-mono text-sm"
                    />
                  </div>
                  <div 
                    className="h-16 rounded-lg mt-3"
                    style={{
                      background: `linear-gradient(135deg, ${formData.primary_color} 0%, ${formData.secondary_color} 100%)`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Privacy & Save */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <label className="flex items-center space-x-3 cursor-pointer mb-6">
                <input
                  type="checkbox"
                  checked={formData.is_public}
                  onChange={(e) => setFormData({...formData, is_public: e.target.checked})}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded"
                />
                <div>
                  <span className="font-medium text-gray-900">🔓 Takım Herkese Açık</span>
                  <p className="text-sm text-gray-600">Kapalıysa sadece üyeler görebilir</p>
                </div>
              </label>

              <button
                onClick={handleSaveGeneral}
                disabled={saving}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-bold text-lg disabled:opacity-50"
              >
                <Save className="w-6 h-6" />
                <span>{saving ? 'Kaydediliyor...' : 'Kaydet'}</span>
              </button>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-red-900 mb-2">⚠️ Tehlikeli Bölge</h3>
              <p className="text-sm text-red-700 mb-4">Takımı silmek geri alınamaz.</p>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold"
              >
                <Trash2 className="w-5 h-5" />
                <span>Takımı Sil</span>
              </button>
            </div>
          </div>
        )}

        {/* LANDING PAGE TAB */}
        {activeTab === 'landing' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">🎨 Karşılama Sayfası Editörü</h3>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleToggleLandingPageActive}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium ${
                      isLandingPageActive
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    <Check className="w-5 h-5" />
                    <span>{isLandingPageActive ? 'Aktif' : 'Pasif'}</span>
                  </button>
                  <button
                    onClick={handleSaveLandingPage}
                    disabled={saving}
                    className="flex items-center space-x-2 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium disabled:opacity-50"
                  >
                    <Save className="w-5 h-5" />
                    <span>{saving ? 'Kaydediliyor...' : 'Kaydet'}</span>
                  </button>
                </div>
              </div>

              {/* Code Tabs */}
              <div className="flex border-b mb-4">
                <button
                  onClick={() => setLandingPageTab('html')}
                  className={`px-4 py-2 font-medium ${
                    landingPageTab === 'html'
                      ? 'border-b-2 border-orange-500 text-orange-600'
                      : 'text-gray-600'
                  }`}
                >
                  HTML
                </button>
                <button
                  onClick={() => setLandingPageTab('css')}
                  className={`px-4 py-2 font-medium ${
                    landingPageTab === 'css'
                      ? 'border-b-2 border-blue-500 text-blue-600'
                      : 'text-gray-600'
                  }`}
                >
                  CSS
                </button>
                <button
                  onClick={() => setLandingPageTab('js')}
                  className={`px-4 py-2 font-medium ${
                    landingPageTab === 'js'
                      ? 'border-b-2 border-yellow-500 text-yellow-600'
                      : 'text-gray-600'
                  }`}
                >
                  JavaScript
                </button>
              </div>

              {/* Code Editor */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  {landingPageTab === 'html' && (
                    <textarea
                      value={html}
                      onChange={(e) => setHtml(e.target.value)}
                      placeholder="HTML kodunuzu buraya yazın..."
                      className="w-full h-96 p-4 font-mono text-sm border rounded-lg focus:ring-2 focus:ring-orange-500 resize-none"
                      spellCheck="false"
                    />
                  )}
                  {landingPageTab === 'css' && (
                    <textarea
                      value={css}
                      onChange={(e) => setCss(e.target.value)}
                      placeholder="CSS kodunuzu buraya yazın..."
                      className="w-full h-96 p-4 font-mono text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                      spellCheck="false"
                    />
                  )}
                  {landingPageTab === 'js' && (
                    <textarea
                      value={js}
                      onChange={(e) => setJs(e.target.value)}
                      placeholder="JavaScript kodunuzu buraya yazın..."
                      className="w-full h-96 p-4 font-mono text-sm border rounded-lg focus:ring-2 focus:ring-yellow-500 resize-none"
                      spellCheck="false"
                    />
                  )}
                </div>

                {/* Preview */}
                <div>
                  <div className="bg-gray-100 px-4 py-2 rounded-t-lg font-medium text-sm text-gray-700 flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Önizleme
                  </div>
                  <iframe
                    srcDoc={getPreviewContent()}
                    className="w-full h-96 border rounded-b-lg"
                    title="Preview"
                    sandbox="allow-scripts"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* JOIN REQUESTS TAB */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">📬 Katılma İstekleri</h3>
            
            {joinRequests.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Bell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p>Henüz katılma isteği yok</p>
              </div>
            ) : (
              <div className="space-y-4">
                {joinRequests.map(request => {
                  const user = getUserById(request.user_id)
                  return (
                    <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{user?.username || 'Kullanıcı'}</p>
                        <p className="text-sm text-gray-600">{user?.email}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(request.created_at).toLocaleDateString('tr-TR')}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleApproveRequest(request.id)}
                          className="flex items-center space-x-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium"
                        >
                          <UserCheck className="w-4 h-4" />
                          <span>Onayla</span>
                        </button>
                        <button
                          onClick={() => handleRejectRequest(request.id)}
                          className="flex items-center space-x-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium"
                        >
                          <UserX className="w-4 h-4" />
                          <span>Reddet</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Takımı Sil</h2>
            <p className="text-gray-700 mb-4">
              Takımı silmek için takım adını yazın: <strong>{team.name}</strong>
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Takım adını buraya yazın"
              className="w-full px-4 py-3 border-2 border-red-300 rounded-lg mb-4"
            />
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false)
                  setDeleteConfirmText('')
                }}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium"
              >
                İptal
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteConfirmText !== team.name}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold disabled:opacity-50"
              >
                Takımı Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
