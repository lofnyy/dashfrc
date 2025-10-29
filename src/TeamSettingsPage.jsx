import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Trash2, AlertTriangle, Image, Palette, Shield, Info, UserCheck, UserX, Bell, Edit, Award, Plus, X } from 'lucide-react'
import { teamAPI, rolesAPI } from './api'

export default function TeamSettingsPage({ team, currentUser, onBack, onUpdate, onDelete, users, onEditLandingPage }) {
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
  const [joinRequests, setJoinRequests] = useState([])
  const [loadingRequests, setLoadingRequests] = useState(true)
  
  const [roles, setRoles] = useState([])
  const [showNewRoleModal, setShowNewRoleModal] = useState(false)
  const [showEditRoleModal, setShowEditRoleModal] = useState(false)
  const [editingRole, setEditingRole] = useState(null)
  const [newRoleName, setNewRoleName] = useState('')
  const [newRoleColor, setNewRoleColor] = useState('#3B82F6')
  const [newRoleDescription, setNewRoleDescription] = useState('')
  const [roleAssignments, setRoleAssignments] = useState([])

  const isOwner = team.createdBy === currentUser?.id

  useEffect(() => {
    if (isOwner) {
      loadJoinRequests()
      loadRoles()
    }
  }, [team.id, isOwner])

  const loadJoinRequests = async () => {
    try {
      setLoadingRequests(true)
      const requests = await teamAPI.getJoinRequests(team.id)
      setJoinRequests(requests)
    } catch (error) {
      console.error('İstekler yüklenemedi:', error)
    } finally {
      setLoadingRequests(false)
    }
  }

  const handleApproveRequest = async (requestId) => {
    try {
      await teamAPI.approveJoinRequest(requestId, team.id, currentUser.id)
      await loadJoinRequests()
      setMessage('✅ İstek onaylandı!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('İstek onaylanamadı: ' + error.message)
    }
  }

  const handleRejectRequest = async (requestId) => {
    try {
      await teamAPI.rejectJoinRequest(requestId)
      await loadJoinRequests()
      setMessage('❌ İstek reddedildi')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('İstek reddedilemedi: ' + error.message)
    }
  }

  const getUserById = (userId) => users?.find(u => u.id === userId)

  const loadRoles = async () => {
    try {
      const [rolesData, assignmentsData] = await Promise.all([
        rolesAPI.getRoles(team.id),
        rolesAPI.getTeamRoleAssignments(team.id)
      ])
      setRoles(rolesData)
      setRoleAssignments(assignmentsData)
    } catch (error) {
      console.error('Roller yüklenemedi:', error)
    }
  }

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) return
    
    try {
      await rolesAPI.createRole(team.id, newRoleName, newRoleColor, newRoleDescription)
      setNewRoleName('')
      setNewRoleColor('#3B82F6')
      setNewRoleDescription('')
      setShowNewRoleModal(false)
      loadRoles()
      setMessage('✅ Rol oluşturuldu!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('Rol oluşturulamadı: ' + error.message)
    }
  }

  const handleDeleteRole = async (roleId) => {
    if (!confirm('Bu rolü silmek istediğinize emin misiniz?')) return
    
    try {
      await rolesAPI.deleteRole(roleId)
      loadRoles()
      setMessage('✅ Rol silindi')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('Rol silinemedi: ' + error.message)
    }
  }

  const handleTogglePermission = async (roleId, permissionKey, currentValue) => {
    try {
      await rolesAPI.setPermission(roleId, permissionKey, !currentValue)
      loadRoles()
    } catch (error) {
      alert('Yetki güncellenemedi: ' + error.message)
    }
  }

  const handleAssignRole = async (userId, roleId) => {
    try {
      await rolesAPI.assignRole(userId, team.id, roleId)
      loadRoles()
      setMessage('✅ Rol atandı!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('Rol atanamadı: ' + error.message)
    }
  }

  const handleRemoveRole = async (userId, roleId) => {
    try {
      await rolesAPI.removeRole(userId, team.id, roleId)
      loadRoles()
      setMessage('✅ Rol kaldırıldı')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      alert('Rol kaldırılamadı: ' + error.message)
    }
  }

  const getUserRolesInTeam = (userId) => {
    return roleAssignments
      .filter(ra => ra.user_id === userId)
      .map(ra => ra.team_roles)
  }

  const getPermissionValue = (role, permissionKey) => {
    const perm = role.role_permissions?.find(p => p.permission_key === permissionKey)
    return perm?.permission_value || false
  }

  const availablePermissions = [
    { key: 'manage_team', label: 'Takım Ayarlarını Yönet', icon: '⚙️' },
    { key: 'manage_members', label: 'Üyeleri Yönet', icon: '👥' },
    { key: 'manage_tasks', label: 'Görevleri Yönet', icon: '📋' },
    { key: 'manage_posts', label: 'Gönderileri Yönet', icon: '📝' },
    { key: 'view_tasks', label: 'Görevleri Görüntüle', icon: '👁️' },
    { key: 'create_posts', label: 'Gönderi Oluştur', icon: '✍️' }
  ]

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

  const handleSave = async () => {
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
        onBack()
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Info className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Temel Bilgiler</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Takım Adı
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Takım adı"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Takım Numarası
              </label>
              <input
                type="number"
                value={formData.number}
                onChange={(e) => setFormData({...formData, number: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="10012"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Açıklama
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Takım hakkında kısa açıklama..."
              />
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-purple-100 rounded-xl">
              <Image className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Logo</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo URL
              </label>
              <input
                type="url"
                value={formData.logo_url}
                onChange={(e) => setFormData({...formData, logo_url: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="https://example.com/logo.png"
              />
            </div>

            {formData.logo_url && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Önizleme:</p>
                <img
                  src={formData.logo_url}
                  alt="Logo preview"
                  className="w-32 h-32 object-contain bg-white rounded-lg border border-gray-200"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/128?text=Logo'}
                />
              </div>
            )}
          </div>
        </div>

        {/* Colors */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-pink-100 rounded-xl">
              <Palette className="w-6 h-6 text-pink-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Renkler</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ana Renk
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={formData.primary_color}
                  onChange={(e) => setFormData({...formData, primary_color: e.target.value})}
                  className="w-16 h-12 rounded-lg border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.primary_color}
                  onChange={(e) => setFormData({...formData, primary_color: e.target.value})}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                İkincil Renk
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={formData.secondary_color}
                  onChange={(e) => setFormData({...formData, secondary_color: e.target.value})}
                  className="w-16 h-12 rounded-lg border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.secondary_color}
                  onChange={(e) => setFormData({...formData, secondary_color: e.target.value})}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent font-mono"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Önizleme:</p>
            <div 
              className="h-20 rounded-lg"
              style={{
                background: `linear-gradient(135deg, ${formData.primary_color} 0%, ${formData.secondary_color} 100%)`
              }}
            />
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-green-100 rounded-xl">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Gizlilik</h2>
          </div>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_public}
              onChange={(e) => setFormData({...formData, is_public: e.target.checked})}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <div>
              <span className="font-medium text-gray-900">Takım Herkese Açık</span>
              <p className="text-sm text-gray-600">
                Kapalıysa sadece üyeler takımı görebilir
              </p>
            </div>
          </label>
        </div>

        {/* Join Requests */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Bell className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Katılma İstekleri</h2>
            </div>
            {joinRequests.length > 0 && (
              <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                {joinRequests.length}
              </span>
            )}
          </div>

          {loadingRequests ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
              <p className="text-gray-500 mt-2">Yükleniyor...</p>
            </div>
          ) : joinRequests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>Bekleyen katılma isteği yok</p>
            </div>
          ) : (
            <div className="space-y-3">
              {joinRequests.map(request => {
                const user = getUserById(request.user_id)
                return (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {user?.username?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {user?.username || 'Bilinmeyen Kullanıcı'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(request.created_at).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleApproveRequest(request.id)}
                        className="flex items-center space-x-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors text-sm font-medium"
                        title="Onayla"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Onayla</span>
                      </button>
                      <button
                        onClick={() => handleRejectRequest(request.id)}
                        className="flex items-center space-x-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm font-medium"
                        title="Reddet"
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

        {/* Landing Page Editor */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-orange-100 rounded-xl">
              <Edit className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Karşılama Sayfası</h2>
          </div>

          <p className="text-gray-600 mb-4">
            Takımınıza katılmamış kullanıcılar için özel bir karşılama sayfası oluşturun. 
            HTML, CSS ve JavaScript kullanarak istediğiniz gibi özelleştirebilirsiniz.
          </p>

          <button
            onClick={onEditLandingPage}
            className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-bold text-lg"
          >
            <Edit className="w-6 h-6" />
            <span>Karşılama Sayfasını Düzenle</span>
          </button>
        </div>

        {/* Roles and Permissions */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-indigo-100 rounded-xl">
                <Award className="w-6 h-6 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Roller ve Yetkiler</h2>
            </div>
            <button
              onClick={() => setShowNewRoleModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni Rol</span>
            </button>
          </div>

          <div className="space-y-4">
            {roles.map(role => (
              <div key={role.id} className="border-2 border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: role.color }}
                    />
                    <div>
                      <h3 className="font-bold text-gray-900">{role.name}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteRole(role.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Rolü Sil"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                  {availablePermissions.map(perm => {
                    const hasPermission = getPermissionValue(role, perm.key)
                    return (
                      <label
                        key={perm.key}
                        className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={hasPermission}
                          onChange={() => handleTogglePermission(role.id, perm.key, hasPermission)}
                          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">
                          {perm.icon} {perm.label}
                        </span>
                      </label>
                    )
                  })}
                </div>

                {/* User assignments for this role */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">Bu role sahip üyeler:</p>
                  <div className="flex flex-wrap gap-2">
                    {roleAssignments
                      .filter(ra => ra.role_id === role.id)
                      .map(ra => {
                        const user = getUserById(ra.user_id)
                        return user ? (
                          <div
                            key={ra.user_id}
                            className="flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-full"
                          >
                            <span className="text-sm text-gray-700">{user.username}</span>
                            <button
                              onClick={() => handleRemoveRole(ra.user_id, role.id)}
                              className="hover:bg-gray-200 rounded-full p-1"
                            >
                              <X className="w-3 h-3 text-gray-600" />
                            </button>
                          </div>
                        ) : null
                      })}
                    
                    {/* Add member dropdown */}
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAssignRole(parseInt(e.target.value), role.id)
                          e.target.value = ''
                        }
                      }}
                      className="text-sm px-3 py-1 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="">+ Üye Ekle</option>
                      {team.members?.map(memberId => {
                        const user = getUserById(memberId)
                        const hasRole = roleAssignments.some(
                          ra => ra.user_id === memberId && ra.role_id === role.id
                        )
                        return user && !hasRole ? (
                          <option key={user.id} value={user.id}>
                            {user.username}
                          </option>
                        ) : null
                      })}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-bold text-lg disabled:opacity-50"
        >
          <Save className="w-6 h-6" />
          <span>{saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}</span>
        </button>

        {/* Danger Zone */}
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-red-100 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-red-900">Tehlikeli Bölge</h2>
          </div>

          <p className="text-sm text-red-700 mb-4">
            Takımı silmek geri alınamaz bir işlemdir. Tüm veriler kalıcı olarak silinecektir.
          </p>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-bold"
          >
            <Trash2 className="w-5 h-5" />
            <span>Takımı Sil</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6 text-white">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Takımı Sil</h2>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-gray-700">
                Bu işlem <strong>geri alınamaz</strong>. Takımı silmek için takım adını yazın:
              </p>
              
              <div className="p-3 bg-gray-100 rounded-lg">
                <code className="font-bold text-lg">{team.name}</code>
              </div>

              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Takım adını buraya yazın"
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowDeleteModal(false)
                    setDeleteConfirmText('')
                  }}
                  className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleteConfirmText !== team.name}
                  className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Takımı Sil
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Role Modal */}
      {showNewRoleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Yeni Rol Oluştur</h3>
              <button onClick={() => setShowNewRoleModal(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rol Adı
                </label>
                <input
                  type="text"
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="Örn: Geliştirici"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Açıklama
                </label>
                <textarea
                  value={newRoleDescription}
                  onChange={(e) => setNewRoleDescription(e.target.value)}
                  placeholder="Rol açıklaması..."
                  rows="2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Renk
                </label>
                <input
                  type="color"
                  value={newRoleColor}
                  onChange={(e) => setNewRoleColor(e.target.value)}
                  className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
                />
              </div>
              
              <button
                onClick={handleCreateRole}
                className="w-full px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg transition-all font-bold"
              >
                Oluştur
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
