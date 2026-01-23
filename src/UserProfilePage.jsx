import { useState, useEffect } from 'react'
import { ArrowLeft, Edit2, Save, X, MapPin, Link as LinkIcon, Github, Twitter, Linkedin, Award, Users, MessageSquare, BookOpen, Calendar, Mail, LogOut, AlertTriangle, Globe } from 'lucide-react'
import { userProfileAPI, teamAPI, userAPI } from './api'
import { useLanguage } from './i18n/LanguageContext'

export default function UserProfilePage({ currentUser, onBack, viewingUserId = null, onLogout }) {
  const { language, setLanguage, t } = useLanguage()
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState(null)
  const [userTeams, setUserTeams] = useState([])
  const [displayUser, setDisplayUser] = useState(null) // Görüntülenen kullanıcı bilgileri
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [logoutPassword, setLogoutPassword] = useState('')
  const [logoutError, setLogoutError] = useState('')

  // Edit form state
  const [editForm, setEditForm] = useState({
    bio: '',
    location: '',
    website: '',
    github_username: '',
    twitter_username: '',
    linkedin_url: '',
    frc_role: 'student',
    graduation_year: new Date().getFullYear()
  })

  const isOwnProfile = !viewingUserId || viewingUserId === currentUser?.id
  const userId = viewingUserId || currentUser?.id

  useEffect(() => {
    if (userId) {
      loadProfile()
    } else {
      setLoading(false)
    }
  }, [userId])

  const loadProfile = async () => {
    try {
      setLoading(true)
      const [profileData, statsData, teamsData, usersData] = await Promise.all([
        userProfileAPI.get(userId),
        userProfileAPI.getStats(userId),
        teamAPI.getAll(),
        userAPI.getAll()
      ])

      setProfile(profileData)
      setStats(statsData)

      // Görüntülenen kullanıcıyı bul
      const targetUser = usersData.find(u => u.id === userId)
      setDisplayUser(targetUser || currentUser)

      // Filter user's teams
      const myTeams = teamsData.filter(team =>
        team.members?.some(m => m.id === userId) || team.members?.includes(userId)
      )
      setUserTeams(myTeams)

      // Set edit form
      setEditForm({
        bio: profileData.bio || '',
        location: profileData.location || '',
        website: profileData.website || '',
        github_username: profileData.github_username || '',
        twitter_username: profileData.twitter_username || '',
        linkedin_url: profileData.linkedin_url || '',
        frc_role: profileData.frc_role || 'student',
        graduation_year: profileData.graduation_year || new Date().getFullYear()
      })
    } catch (error) {
      console.error('Profil yüklenmedi:', error)
      // Hata durumunda currentUser'u kullan
      setDisplayUser(currentUser)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await userProfileAPI.update(userId, editForm)
      await loadProfile()
      setIsEditing(false)
    } catch (error) {
      alert('Profil güncellenemedi: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleLogoutConfirm = async () => {
    try {
      setLogoutError('')

      if (!logoutPassword.trim()) {
        setLogoutError('Lütfen şifrenizi girin!')
        return
      }

      // Verify password
      const users = await userAPI.getAll()
      const user = users.find(u => u.id === currentUser.id)

      console.log('User found:', user)
      console.log('Stored password:', user?.password)
      console.log('Entered password:', logoutPassword)

      if (!user) {
        setLogoutError('Kullanıcı bulunamadı!')
        return
      }

      // Check password (case-sensitive exact match)
      if (user.password !== logoutPassword) {
        setLogoutError('Şifre yanlış! Lütfen tekrar deneyin.')
        return
      }

      // Logout
      setShowLogoutModal(false)
      setLogoutPassword('')
      onLogout()
    } catch (error) {
      console.error('Logout error:', error)
      setLogoutError('Bir hata oluştu: ' + error.message)
    }
  }

  const getRoleLabel = (role) => {
    const roles = {
      student: '🎓 Öğrenci',
      mentor: '👨‍🏫 Mentor',
      coach: '🏆 Koç',
      alumni: '🎖️ Mezun',
      other: '👤 Diğer'
    }
    return roles[role] || '👤 Kullanıcı'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t('profile.loading')}</p>
        </div>
      </div>
    )
  }

  if (!userId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
          <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Giriş Yapmalısınız</h2>
          <p className="text-gray-600 mb-6">Profil sayfasını görüntülemek için lütfen giriş yapın.</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
          >
            Ana Sayfaya Dön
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
            <button
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{t('common.back')}</span>
            </button>

            {isOwnProfile && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <Edit2 className="w-5 h-5" />
                <span>{t('profile.editProfile')}</span>
              </button>
            )}

            {isEditing && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                  <span>{t('common.cancel')}</span>
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Save className="w-5 h-5" />
                  <span>{saving ? t('common.saving') : t('common.save')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Profile Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center">
                {/* Avatar */}
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  {displayUser?.username?.charAt(0).toUpperCase() || '?'}
                </div>

                {/* Username */}
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {displayUser?.username || 'Kullanıcı'}
                </h2>

                {/* Email - Sadece kendi profilinde göster */}
                {isOwnProfile && displayUser?.email && (
                  <div className="flex items-center justify-center text-gray-600 mb-3">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="text-sm">{displayUser.email}</span>
                  </div>
                )}

                {/* Role */}
                <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
                  {getRoleLabel(profile?.frc_role)}
                </div>

                {/* Bio */}
                {isEditing ? (
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    placeholder={t('profile.bio')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    rows="4"
                  />
                ) : (
                  <p className="text-gray-600 text-sm">
                    {profile?.bio || t('profile.noBio')}
                  </p>
                )}
              </div>

              {/* Details */}
              <div className="mt-6 space-y-3 border-t border-gray-200 pt-4">
                {/* Location */}
                {isEditing ? (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      placeholder="Konum"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                ) : profile?.location && (
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span>{profile.location}</span>
                  </div>
                )}

                {/* Website */}
                {isEditing ? (
                  <div className="flex items-center space-x-2">
                    <LinkIcon className="w-5 h-5 text-gray-400" />
                    <input
                      type="url"
                      value={editForm.website}
                      onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                      placeholder="Website"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                ) : profile?.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800"
                  >
                    <LinkIcon className="w-5 h-5" />
                    <span className="truncate">{profile.website}</span>
                  </a>
                )}

                {/* Graduation Year */}
                {isEditing && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <select
                      value={editForm.frc_role}
                      onChange={(e) => setEditForm({ ...editForm, frc_role: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="student">Öğrenci</option>
                      <option value="mentor">Mentor</option>
                      <option value="coach">Koç</option>
                      <option value="alumni">Mezun</option>
                      <option value="other">Diğer</option>
                    </select>
                  </div>
                )}

                {isEditing && editForm.frc_role === 'student' && (
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={editForm.graduation_year}
                      onChange={(e) => setEditForm({ ...editForm, graduation_year: parseInt(e.target.value) })}
                      placeholder="Mezuniyet Yılı"
                      min="2020"
                      max="2030"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="mt-6 space-y-3 border-t border-gray-200 pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">Sosyal Medya</h3>

                {/* GitHub */}
                {isEditing ? (
                  <div className="flex items-center space-x-2">
                    <Github className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={editForm.github_username}
                      onChange={(e) => setEditForm({ ...editForm, github_username: e.target.value })}
                      placeholder="GitHub kullanıcı adı"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                ) : profile?.github_username && (
                  <a
                    href={`https://github.com/${profile.github_username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
                  >
                    <Github className="w-5 h-5" />
                    <span>@{profile.github_username}</span>
                  </a>
                )}

                {/* Twitter */}
                {isEditing ? (
                  <div className="flex items-center space-x-2">
                    <Twitter className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={editForm.twitter_username}
                      onChange={(e) => setEditForm({ ...editForm, twitter_username: e.target.value })}
                      placeholder="Twitter kullanıcı adı"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                ) : profile?.twitter_username && (
                  <a
                    href={`https://twitter.com/${profile.twitter_username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-500 hover:text-blue-700"
                  >
                    <Twitter className="w-5 h-5" />
                    <span>@{profile.twitter_username}</span>
                  </a>
                )}

                {/* LinkedIn */}
                {isEditing ? (
                  <div className="flex items-center space-x-2">
                    <Linkedin className="w-5 h-5 text-gray-400" />
                    <input
                      type="url"
                      value={editForm.linkedin_url}
                      onChange={(e) => setEditForm({ ...editForm, linkedin_url: e.target.value })}
                      placeholder="LinkedIn profil URL"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                ) : profile?.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-700 hover:text-blue-900"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Teams */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">📊 İstatistikler</h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-900">{stats?.teams_joined || 0}</div>
                  <div className="text-sm text-blue-700">Takım</div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
                  <MessageSquare className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-900">{stats?.ai_messages_sent || 0}</div>
                  <div className="text-sm text-purple-700">AI Mesajı</div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center">
                  <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-900">{stats?.tutorials_completed || 0}</div>
                  <div className="text-sm text-green-700">Eğitim</div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 text-center">
                  <Award className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-orange-900">{stats?.teams_created || 0}</div>
                  <div className="text-sm text-orange-700">Oluşturulan</div>
                </div>
              </div>
            </div>

            {/* Teams */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">🏆 Takımlar</h3>

              {userTeams.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p>Henüz bir takıma katılmamış</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userTeams.map(team => (
                    <div
                      key={team.id}
                      className="border-2 border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold text-gray-900">{team.name}</h4>
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">
                          #{team.number}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{team.description}</p>
                      <div className="mt-3 flex items-center text-xs text-gray-500">
                        <Users className="w-4 h-4 mr-1" />
                        <span>{team.members?.length || 0} üye</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Language Settings - Only for own profile */}
            {isOwnProfile && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Globe className="w-6 h-6 mr-2 text-indigo-600" />
                  {t('profile.language')}
                </h3>

                <div className="space-y-4">
                  <p className="text-sm text-gray-600">{t('profile.chooseLanguage')}</p>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setLanguage('tr')}
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all font-bold ${language === 'tr'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                        : 'border-gray-200 hover:border-indigo-300 text-gray-600'
                        }`}
                    >
                      <span className="text-2xl">🇹🇷</span>
                      <span>{t('profile.turkish')}</span>
                    </button>
                    <button
                      onClick={() => setLanguage('en')}
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl border-2 transition-all font-bold ${language === 'en'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                        : 'border-gray-200 hover:border-indigo-300 text-gray-600'
                        }`}
                    >
                      <span className="text-2xl">🇺🇸</span>
                      <span>{t('profile.english')}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Logout Button - Only for own profile */}
            {isOwnProfile && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-bold text-lg"
                >
                  <LogOut className="w-6 h-6" />
                  <span>{t('profile.logout')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6 text-white">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Çıkış Yap</h2>
                  <p className="text-sm text-red-100">Emin misiniz?</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <p className="text-gray-700">
                Çıkış yapmak için lütfen şifrenizi girin:
              </p>

              <input
                type="password"
                value={logoutPassword}
                onChange={(e) => setLogoutPassword(e.target.value)}
                placeholder="Şifreniz"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleLogoutConfirm()}
              />

              {logoutError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {logoutError}
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowLogoutModal(false)
                    setLogoutPassword('')
                    setLogoutError('')
                  }}
                  className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  onClick={handleLogoutConfirm}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white rounded-lg transition-all font-bold"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
