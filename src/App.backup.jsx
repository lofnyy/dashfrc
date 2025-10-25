import { useState, useEffect } from 'react'
import { Users, Plus, LogIn, LogOut, UserPlus, Trash2, Crown, Eye, EyeOff, Hash, Search } from 'lucide-react'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [teams, setTeams] = useState([])
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false)
  const [loginUsername, setLoginUsername] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [registerUsername, setRegisterUsername] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('')
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [showRegisterPassword, setShowRegisterPassword] = useState(false)
  const [error, setError] = useState('')
  const [newTeamName, setNewTeamName] = useState('')
  const [newTeamNumber, setNewTeamNumber] = useState('')
  const [newTeamDescription, setNewTeamDescription] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  // Load data from localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('users')
    const savedTeams = localStorage.getItem('teams')
    const savedCurrentUser = localStorage.getItem('currentUser')
    
    if (savedUsers) setUsers(JSON.parse(savedUsers))
    if (savedTeams) setTeams(JSON.parse(savedTeams))
    if (savedCurrentUser) setCurrentUser(JSON.parse(savedCurrentUser))
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem('teams', JSON.stringify(teams))
  }, [teams])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('currentUser')
    }
  }, [currentUser])

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')

    if (!registerUsername.trim() || !registerEmail.trim() || !registerPassword) {
      setError('Tüm alanlar gereklidir')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(registerEmail.trim())) {
      setError('Geçerli bir email adresi girin')
      return
    }

    if (registerPassword.length < 4) {
      setError('Şifre en az 4 karakter olmalıdır')
      return
    }

    if (registerPassword !== registerConfirmPassword) {
      setError('Şifreler eşleşmiyor')
      return
    }

    const existingUser = users.find(u => u.username === registerUsername.trim())
    if (existingUser) {
      setError('Bu kullanıcı adı zaten kullanılıyor')
      return
    }

    const existingEmail = users.find(u => u.email === registerEmail.trim())
    if (existingEmail) {
      setError('Bu email adresi zaten kullanılıyor')
      return
    }

    const newUser = {
      id: Date.now(),
      username: registerUsername.trim(),
      email: registerEmail.trim(),
      password: registerPassword,
      createdAt: new Date().toISOString()
    }

    setUsers([...users, newUser])
    setCurrentUser(newUser)
    setRegisterUsername('')
    setRegisterEmail('')
    setRegisterPassword('')
    setRegisterConfirmPassword('')
    setShowRegisterModal(false)
    setError('')
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (!loginUsername.trim() || !loginPassword) {
      setError('Kullanıcı adı ve şifre gereklidir')
      return
    }

    const user = users.find(u => u.username === loginUsername.trim())
    
    if (!user) {
      setError('Kullanıcı bulunamadı')
      return
    }

    if (user.password !== loginPassword) {
      setError('Şifre yanlış')
      return
    }
    
    setCurrentUser(user)
    setLoginUsername('')
    setLoginPassword('')
    setShowLoginModal(false)
    setError('')
  }

  const handleLogout = () => {
    setCurrentUser(null)
  }

  const handleCreateTeam = (e) => {
    e.preventDefault()
    setError('')

    if (!newTeamName.trim() || !newTeamNumber || !currentUser) {
      setError('Takım adı ve numarası gereklidir')
      return
    }

    const teamNumber = parseInt(newTeamNumber)
    if (isNaN(teamNumber) || teamNumber < 1 || teamNumber > 20000) {
      setError('Takım numarası 1 ile 20000 arasında olmalıdır')
      return
    }

    const existingTeam = teams.find(t => t.number === teamNumber)
    if (existingTeam) {
      setError('Bu takım numarası zaten kullanılıyor')
      return
    }

    const team = {
      id: Date.now(),
      name: newTeamName.trim(),
      number: teamNumber,
      description: newTeamDescription.trim(),
      createdBy: currentUser.id,
      createdAt: new Date().toISOString(),
      members: [currentUser.id]
    }

    setTeams([...teams, team])
    setNewTeamName('')
    setNewTeamNumber('')
    setNewTeamDescription('')
    setShowCreateTeamModal(false)
    setError('')
  }

  const handleJoinTeam = (teamId) => {
    if (!currentUser) return

    setTeams(teams.map(team => {
      if (team.id === teamId && !team.members.includes(currentUser.id)) {
        return { ...team, members: [...team.members, currentUser.id] }
      }
      return team
    }))
  }

  const handleLeaveTeam = (teamId) => {
    if (!currentUser) return

    setTeams(teams.map(team => {
      if (team.id === teamId) {
        return { ...team, members: team.members.filter(id => id !== currentUser.id) }
      }
      return team
    }))
  }

  const handleDeleteTeam = (teamId) => {
    setTeams(teams.filter(team => team.id !== teamId))
  }

  const getUserById = (userId) => {
    return users.find(u => u.id === userId)
  }

  const isTeamOwner = (team) => {
    return currentUser && team.createdBy === currentUser.id
  }

  const isMember = (team) => {
    return currentUser && team.members.includes(currentUser.id)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Takım Yönetimi</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <>
                  <span className="text-sm text-gray-600">
                    Hoş geldin, <span className="font-semibold text-gray-900">{currentUser.username}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Çıkış Yap</span>
                  </button>
                </>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg transition-all shadow-sm hover:shadow"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Giriş Yap</span>
                  </button>
                  <button
                    onClick={() => setShowRegisterModal(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all shadow-md hover:shadow-lg"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Kayıt Ol</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar and Create Team Button */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Takım adı veya numarası ile ara..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm"
            />
          </div>
          
          {/* Create Team Button */}
          {currentUser && (
            <button
              onClick={() => setShowCreateTeamModal(true)}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg transition-all shadow-md hover:shadow-lg font-medium whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span>Yeni Takım Oluştur</span>
            </button>
          )}
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Henüz takım yok</h3>
              <p className="text-gray-500">
                {currentUser ? 'İlk takımı sen oluştur!' : 'Takım oluşturmak için giriş yapın'}
              </p>
            </div>
          ) : (() => {
            // Filter teams based on search query
            const filteredTeams = teams.filter(team => {
              const query = searchQuery.toLowerCase().trim()
              if (!query) return true
              
              const matchesName = team.name.toLowerCase().includes(query)
              const matchesNumber = team.number.toString().includes(query)
              const owner = getUserById(team.createdBy)
              const matchesOwner = owner?.username.toLowerCase().includes(query)
              
              return matchesName || matchesNumber || matchesOwner
            })

            if (filteredTeams.length === 0) {
              return (
                <div className="col-span-full text-center py-16">
                  <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Takım bulunamadı</h3>
                  <p className="text-gray-500">
                    "{searchQuery}" için sonuç bulunamadı
                  </p>
                </div>
              )
            }

            return filteredTeams.map(team => {
              const owner = getUserById(team.createdBy)
              const memberCount = team.members.length
              const isOwner = isTeamOwner(team)
              const isMemberOfTeam = isMember(team)

              return (
                <div
                  key={team.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{team.name}</h3>
                          <span className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold rounded-full">
                            #{team.number}
                          </span>
                        </div>
                        {team.description && (
                          <p className="text-sm text-gray-600 mb-3">{team.description}</p>
                        )}
                      </div>
                      {isOwner && (
                        <button
                          onClick={() => handleDeleteTeam(team.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Takımı Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Hash className="w-4 h-4 text-purple-500" />
                        <span>Takım No: <span className="font-bold text-gray-900">{team.number}</span></span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Crown className="w-4 h-4 text-yellow-500" />
                        <span>Kurucu: <span className="font-medium text-gray-900">{owner?.username}</span></span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>{memberCount} üye</span>
                      </div>

                      {team.members.length > 0 && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-xs font-semibold text-gray-500 mb-2">ÜYELER</p>
                          <div className="flex flex-wrap gap-2">
                            {team.members.map(memberId => {
                              const member = getUserById(memberId)
                              return member ? (
                                <span
                                  key={memberId}
                                  className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                                >
                                  {member.username}
                                  {memberId === team.createdBy && (
                                    <Crown className="w-3 h-3 ml-1 text-yellow-500" />
                                  )}
                                </span>
                              ) : null
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                    {currentUser ? (
                      isMemberOfTeam ? (
                        !isOwner && (
                          <button
                            onClick={() => handleLeaveTeam(team.id)}
                            className="w-full px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors font-medium text-sm"
                          >
                            Takımdan Ayrıl
                          </button>
                        )
                      ) : (
                        <button
                          onClick={() => handleJoinTeam(team.id)}
                          className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-sm"
                        >
                          <UserPlus className="w-4 h-4" />
                          <span>Takıma Katıl</span>
                        </button>
                      )
                    ) : (
                      <button
                        onClick={() => setShowLoginModal(true)}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium text-sm"
                      >
                        <LogIn className="w-4 h-4" />
                        <span>Katılmak için Giriş Yapın</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })
          })()}
        </div>
      </main>

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Kayıt Ol</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleRegister}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kullanıcı Adı *
                </label>
                <input
                  type="text"
                  value={registerUsername}
                  onChange={(e) => setRegisterUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Kullanıcı adınızı girin"
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Email adresinizi girin"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şifre *
                </label>
                <div className="relative">
                  <input
                    type={showRegisterPassword ? "text" : "password"}
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                    placeholder="Şifrenizi girin (en az 4 karakter)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showRegisterPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şifre Tekrar *
                </label>
                <input
                  type="password"
                  value={registerConfirmPassword}
                  onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Şifrenizi tekrar girin"
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowRegisterModal(false)
                    setRegisterUsername('')
                    setRegisterEmail('')
                    setRegisterPassword('')
                    setRegisterConfirmPassword('')
                    setError('')
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-medium"
                >
                  Kayıt Ol
                </button>
              </div>
            </form>
            <div className="mt-4 text-center text-sm text-gray-600">
              Zaten hesabınız var mı?{' '}
              <button
                onClick={() => {
                  setShowRegisterModal(false)
                  setRegisterUsername('')
                  setRegisterEmail('')
                  setRegisterPassword('')
                  setRegisterConfirmPassword('')
                  setError('')
                  setShowLoginModal(true)
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Giriş Yapın
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Giriş Yap</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kullanıcı Adı
                </label>
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Kullanıcı adınızı girin"
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şifre
                </label>
                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                    placeholder="Şifrenizi girin"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false)
                    setLoginUsername('')
                    setLoginPassword('')
                    setError('')
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-medium"
                >
                  Giriş Yap
                </button>
              </div>
            </form>
            <div className="mt-4 text-center text-sm text-gray-600">
              Hesabınız yok mu?{' '}
              <button
                onClick={() => {
                  setShowLoginModal(false)
                  setLoginUsername('')
                  setLoginPassword('')
                  setError('')
                  setShowRegisterModal(true)
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Kayıt Olun
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Yeni Takım Oluştur</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleCreateTeam}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Takım Adı *
                </label>
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="Takım adını girin"
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Takım Numarası *
                </label>
                <input
                  type="number"
                  value={newTeamNumber}
                  onChange={(e) => setNewTeamNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  placeholder="1-20000 arası bir numara girin"
                  min="1"
                  max="20000"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Açıklama
                </label>
                <textarea
                  value={newTeamDescription}
                  onChange={(e) => setNewTeamDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                  placeholder="Takım hakkında kısa bir açıklama (opsiyonel)"
                  rows="3"
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateTeamModal(false)
                    setNewTeamName('')
                    setNewTeamNumber('')
                    setNewTeamDescription('')
                    setError('')
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg transition-all font-medium"
                >
                  Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
