import { useState, useEffect } from 'react'
import { Users, Plus, LogIn, LogOut, UserPlus, Trash2, Crown, Eye, EyeOff, Hash, Search, Home, Calendar, MessageSquare, BookOpen, Bot, AlertCircle, X, User, Gamepad2, ArrowLeft, Zap, CheckSquare } from 'lucide-react'
import { userAPI, teamAPI } from './api'
import TeamDetailPage from './TeamDetailPage'
import TutorialsPage from './TutorialsPage'
import AIAssistantPage from './AIAssistantPage'
import UserProfilePage from './UserProfilePage'
import FRCTrivia from './Games/FRCTrivia'
import ReactionTime from './Games/ReactionTime'
import { useLanguage } from './i18n/LanguageContext'

const APP_VERSION = '0.28.1'

function App() {
  const { language, setLanguage, t } = useLanguage()
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [teams, setTeams] = useState([])
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false)
  const [showBetaWarning, setShowBetaWarning] = useState(false)
  // Password Reset State - DISABLED TEMPORARILY
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false)
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1) // 1: email, 2: code verification, 3: new password
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotCode, setForgotCode] = useState('')
  const [forgotNewPassword, setForgotNewPassword] = useState('')
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('')
  const [forgotPasswordUser, setForgotPasswordUser] = useState(null)
  const [resetCodeData, setResetCodeData] = useState(null)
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
  const [loading, setLoading] = useState(false)
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [activeTab, setActiveTab] = useState('all') // 'all' or 'my-teams'

  const [viewMode, setViewMode] = useState('home') // 'home', 'team-detail', 'tutorials', 'ai-assistant', 'profile', 'games'
  const [activeGame, setActiveGame] = useState(null) // 'trivia', 'reaction', etc.

  // Load data from API and localStorage
  useEffect(() => {
    const savedCurrentUser = localStorage.getItem('currentUser')
    const savedViewMode = localStorage.getItem('viewMode')

    if (savedCurrentUser) {
      setCurrentUser(JSON.parse(savedCurrentUser))
    }
    if (savedViewMode && savedViewMode !== 'home') {
      setViewMode(savedViewMode)
    }

    // Check if beta warning was shown for this version
    const betaWarningShown = localStorage.getItem('betaWarningShown')
    if (betaWarningShown !== APP_VERSION) {
      setShowBetaWarning(true)
    }

    loadData()
  }, [])

  const closeBetaWarning = () => {
    setShowBetaWarning(false)
    localStorage.setItem('betaWarningShown', APP_VERSION)
  }

  const loadData = async () => {
    try {
      const [usersData, teamsData] = await Promise.all([
        userAPI.getAll(),
        teamAPI.getAll()
      ])
      setUsers(usersData)
      setTeams(teamsData)

      // Restore selected team if in team-detail mode
      const savedTeamId = localStorage.getItem('selectedTeamId')
      const savedViewMode = localStorage.getItem('viewMode')
      if (savedTeamId && savedViewMode === 'team-detail') {
        const team = teamsData.find(t => t.id === parseInt(savedTeamId))
        if (team) {
          setSelectedTeam(team)
        } else {
          // Team not found, go back to home
          setViewMode('home')
          localStorage.removeItem('selectedTeamId')
        }
      }
    } catch (error) {
      console.error('Veri yüklenirken hata:', error)
    }
  }

  // Save current user to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('currentUser')
    }
  }, [currentUser])

  // Save viewMode to localStorage
  useEffect(() => {
    localStorage.setItem('viewMode', viewMode)
  }, [viewMode])

  // Save selectedTeam ID to localStorage
  useEffect(() => {
    if (selectedTeam) {
      localStorage.setItem('selectedTeamId', selectedTeam.id.toString())
    } else {
      localStorage.removeItem('selectedTeamId')
    }
  }, [selectedTeam])

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!registerUsername.trim() || !registerEmail.trim() || !registerPassword) {
      setError('Tüm alanlar gereklidir')
      setLoading(false)
      return
    }

    if (registerPassword !== registerConfirmPassword) {
      setError('Şifreler eşleşmiyor')
      setLoading(false)
      return
    }

    try {
      const newUser = await userAPI.register(
        registerUsername.trim(),
        registerEmail.trim(),
        registerPassword
      )

      setCurrentUser(newUser)
      setUsers([...users, newUser])
      setRegisterUsername('')
      setRegisterEmail('')
      setRegisterPassword('')
      setRegisterConfirmPassword('')
      setShowRegisterModal(false)
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!loginUsername.trim() || !loginPassword) {
      setError('Kullanıcı adı ve şifre gereklidir')
      setLoading(false)
      return
    }

    try {
      const user = await userAPI.login(loginUsername.trim(), loginPassword)

      setCurrentUser(user)
      setLoginUsername('')
      setLoginPassword('')
      setShowLoginModal(false)
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setViewMode('home')
    setSelectedTeam(null)
    localStorage.clear()
  }

  /* Password Reset Handlers - DISABLED TEMPORARILY
  const handleForgotPasswordStep1 = async (e) => { ... }
  const handleForgotPasswordStep2 = async (e) => { ... }
  const handleForgotPasswordStep3 = async (e) => { ... }
  */

  const handleCreateTeam = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!newTeamName.trim() || !newTeamNumber || !currentUser) {
      setError('Takım adı ve numarası gereklidir')
      setLoading(false)
      return
    }

    try {
      const newTeam = await teamAPI.create(
        newTeamName.trim(),
        parseInt(newTeamNumber),
        newTeamDescription.trim(),
        currentUser.id
      )

      setTeams([newTeam, ...teams])
      setNewTeamName('')
      setNewTeamNumber('')
      setNewTeamDescription('')
      setShowCreateTeamModal(false)
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRequestJoin = async (teamId) => {
    if (!currentUser) return

    try {
      await teamAPI.requestJoin(teamId, currentUser.id)
      alert('✅ Katılma isteği gönderildi! Takım sahibi onayladığında takıma katılacaksınız.')
    } catch (error) {
      alert(error.message)
    }
  }

  const handleLeaveTeam = async (teamId) => {
    if (!currentUser) return

    try {
      await teamAPI.leave(teamId, currentUser.id)

      setTeams(teams.map(team => {
        if (team.id === teamId) {
          return { ...team, members: team.members.filter(id => id !== currentUser.id) }
        }
        return team
      }))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleDeleteTeam = async (teamId) => {
    if (!currentUser) return

    try {
      await teamAPI.delete(teamId, currentUser.id)
      setTeams(teams.filter(team => team.id !== teamId))
    } catch (error) {
      alert(error.message)
    }
  }

  const openTeamDetail = (team) => {
    setSelectedTeam(team)
    setViewMode('team-detail')
  }

  const closeTeamDetail = () => {
    setSelectedTeam(null)
    setViewMode('home')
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

  // If viewing team detail, show that page
  if (viewMode === 'team-detail' && selectedTeam) {
    return (
      <TeamDetailPage
        team={selectedTeam}
        currentUser={currentUser}
        users={users}
        onBack={closeTeamDetail}
        onLeaveTeam={handleLeaveTeam}
        onDeleteTeam={handleDeleteTeam}
      />
    )
  }

  // If viewing tutorials, show tutorials page
  if (viewMode === 'tutorials') {
    return (
      <TutorialsPage
        currentUser={currentUser}
        onBack={() => setViewMode('home')}
        type="general"
      />
    )
  }

  // Show AI Assistant page
  if (viewMode === 'ai-assistant') {
    return (
      <AIAssistantPage
        currentUser={currentUser}
        onBack={() => setViewMode('home')}
      />
    )
  }

  // Show Profile page
  if (viewMode === 'profile') {
    return (
      <UserProfilePage
        currentUser={currentUser}
        onBack={() => setViewMode('home')}
        onLogout={handleLogout}
      />
    )
  }

  // Show Games page
  if (viewMode === 'games') {
    if (activeGame === 'trivia') {
      return <FRCTrivia onBack={() => setActiveGame(null)} />
    }
    if (activeGame === 'reaction') {
      return <ReactionTime onBack={() => setActiveGame(null)} />
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setViewMode('home')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600" />
                </button>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-1.5 sm:p-2 rounded-lg">
                    <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Oyunlar</h1>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-100 overflow-hidden relative">
              {/* Decorative background elements */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500"></div>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-50 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-rose-50 rounded-full blur-3xl opacity-50"></div>

              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl shadow-lg mb-8 animate-bounce">
                  <Gamepad2 className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 tracking-tight">
                  Oyunlar Çok Yakında! 🎮
                </h2>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  DashFRC takım üyeleri için eğlenceli ve öğretici FRC temalı oyunlar hazırlıyoruz.
                  Refleks testleri, trivia yarışmaları ve strateji oyunları için takipte kalın!
                </p>

                <div className="inline-flex items-center space-x-2 px-6 py-3 bg-pink-50 text-pink-700 rounded-full font-bold text-sm border border-pink-100 uppercase tracking-widest">
                  <span className="relative flex h-3 w-3 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                  </span>
                  Geliştirme Aşamasında
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100">
                  <button
                    onClick={() => setViewMode('home')}
                    className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Ana Sayfaya Dön
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div
                className="bg-gradient-to-br from-blue-500 to-purple-600 p-1.5 sm:p-2 rounded-lg cursor-pointer"
                onClick={() => setViewMode('home')}
              >
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="cursor-pointer" onClick={() => setViewMode('home')}>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-900 tracking-tight">DashFRC</h1>
                <p className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">FRC {t('nav.settings').toLowerCase()} Platformu</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Desktop Only Navigation */}
              <nav className="hidden md:flex items-center space-x-3">
                <button
                  onClick={() => setViewMode('ai-assistant')}
                  className="group relative flex items-center space-x-2 px-3 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg transition-all font-medium"
                >
                  <Bot className="w-4 h-4" />
                  <span>{t('nav.ai')}</span>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                  </span>
                </button>
                <button
                  onClick={() => setViewMode('games')}
                  className="group relative flex items-center space-x-2 px-3 py-2 bg-pink-50 text-pink-700 hover:bg-pink-100 rounded-lg transition-all font-medium"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>{t('nav.games')}</span>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                  </span>
                </button>
                <button
                  onClick={() => setViewMode('tutorials')}
                  className="flex items-center space-x-2 px-3 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg transition-all font-medium"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t('nav.tutorials')}</span>
                </button>
              </nav>

              {currentUser ? (
                <button
                  onClick={() => setViewMode('profile')}
                  className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg transition-all shadow-sm hover:shadow-md font-medium text-xs sm:text-sm"
                >
                  <User className="w-4 h-4" />
                  <span>{currentUser.username}</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all font-medium text-xs sm:text-sm"
                  >
                    Giriş
                  </button>
                  <button
                    onClick={() => setShowRegisterModal(true)}
                    className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all shadow-sm hover:shadow-md font-medium text-xs sm:text-sm"
                  >
                    Kayıt
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Search Bar and Create Team Button */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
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
              <span>{t('home.createTeam')}</span>
            </button>
          )}
        </div>

        {/* Tab Switcher - My Teams / All Teams */}
        {currentUser && (
          <div className="mb-8 flex justify-center sm:justify-start">
            <div className="relative bg-gray-200 p-1 rounded-xl flex w-full max-w-md sm:w-80 shadow-inner">
              {/* Sliding Background Indicator */}
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm transition-all duration-300 ease-out ${activeTab === 'all' ? 'left-1' : 'left-[calc(50%+1px)]'
                  }`}
              />

              <button
                onClick={() => setActiveTab('all')}
                className={`relative z-10 flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-semibold transition-colors duration-200 ${activeTab === 'all' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                <Users className="w-4 h-4" />
                <span>{t('home.allTeams')}</span>
              </button>

              <button
                onClick={() => setActiveTab('my-teams')}
                className={`relative z-10 flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-semibold transition-colors duration-200 ${activeTab === 'my-teams' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                <User className="w-4 h-4" />
                <span>{t('home.myTeams')}</span>
              </button>
            </div>
          </div>
        )}

        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.length === 0 ? (
            <div className="col-span-full">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center border-2 border-blue-100">
                <div className="max-w-2xl mx-auto">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    {t('home.title')}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">
                    {t('home.subtitle')}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900 mb-1">{t('home.featureTaskTitle')}</h3>
                      <p className="text-sm text-gray-600">{t('home.featureTaskDesc')}</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <MessageSquare className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900 mb-1">{t('home.featureFeedTitle')}</h3>
                      <p className="text-sm text-gray-600">{t('home.featureFeedDesc')}</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-gray-900 mb-1">{t('home.featureCollabTitle')}</h3>
                      <p className="text-sm text-gray-600">{t('home.featureCollabDesc')}</p>
                    </div>
                  </div>
                  {currentUser ? (
                    <button
                      onClick={() => setShowCreateTeamModal(true)}
                      className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl font-semibold text-lg"
                    >
                      <Plus className="w-6 h-6" />
                      <span>İlk Takımı Oluştur</span>
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-gray-700 font-medium">Başlamak için giriş yapın veya kayıt olun</p>
                      <div className="flex justify-center space-x-4">
                        <button
                          onClick={() => setShowLoginModal(true)}
                          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                        >
                          <LogIn className="w-5 h-5" />
                          <span>Giriş Yap</span>
                        </button>
                        <button
                          onClick={() => setShowRegisterModal(true)}
                          className="inline-flex items-center space-x-2 px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors font-medium"
                        >
                          <UserPlus className="w-5 h-5" />
                          <span>Kayıt Ol</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (() => {
            // Filter teams based on search query AND active tab
            const filteredTeams = teams.filter(team => {
              // 1. Tab Filter
              if (activeTab === 'my-teams' && currentUser) {
                const isMemberOfTeam = team.members.includes(currentUser.id)
                if (!isMemberOfTeam) return false
              }

              // 2. Search Filter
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
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-bold text-gray-900">{team.name}</h3>
                          <span className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold rounded-full">
                            #{team.number}
                          </span>
                        </div>
                        {team.description && (
                          <p className="text-xs sm:text-sm text-gray-600 mb-3">{team.description}</p>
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
                        <span>{t('team.owner')}: <span className="font-medium text-gray-900">{owner?.username}</span></span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>{memberCount} üye</span>
                      </div>

                      {/* Üyeler sadece takım üyelerine görünür */}
                      {team.members.length > 0 && isMemberOfTeam && (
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

                  <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200">
                    {currentUser ? (
                      isMemberOfTeam ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => openTeamDetail(team)}
                            className="flex-1 flex items-center justify-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-xs sm:text-sm"
                          >
                            <Eye className="w-4 h-4" />
                            <span>{t('team.detail')}</span>
                          </button>
                          {!isOwner && isMemberOfTeam && (
                            <button
                              onClick={() => handleLeaveTeam(team.id)}
                              className="flex-1 px-3 sm:px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors font-medium text-xs sm:text-sm"
                            >
                              Ayrıl
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => openTeamDetail(team)}
                            className="flex-1 flex items-center justify-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium text-xs sm:text-sm"
                          >
                            <Eye className="w-4 h-4" />
                            <span>{t('team.detail')}</span>
                          </button>
                          <button
                            onClick={() => handleRequestJoin(team.id)}
                            className="flex-1 flex items-center justify-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-xs sm:text-sm"
                          >
                            <UserPlus className="w-4 h-4" />
                            <span>{t('team.joinRequest')}</span>
                          </button>
                        </div>
                      )
                    ) : (
                      <button
                        onClick={() => setShowLoginModal(true)}
                        className="w-full flex items-center justify-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium text-xs sm:text-sm"
                      >
                        <LogIn className="w-4 h-4" />
                        <span className="hidden sm:inline">Katılmak için Giriş Yapın</span>
                        <span className="sm:hidden">Giriş Yap</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })
          })()}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-between items-center z-50 transition-transform duration-300 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setViewMode('home')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${viewMode === 'home' ? 'text-blue-600 bg-blue-50' : 'text-gray-500'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Ana Sayfa</span>
        </button>
        <button
          onClick={() => setViewMode('tutorials')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${viewMode === 'tutorials' ? 'text-green-600 bg-green-50' : 'text-gray-500'}`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">{t('nav.tutorials')}</span>
        </button>
        <button
          onClick={() => setViewMode('ai-assistant')}
          className={`relative flex flex-col items-center p-2 rounded-xl transition-colors ${viewMode === 'ai-assistant' ? 'text-purple-600 bg-purple-50' : 'text-gray-500'}`}
        >
          <Bot className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">{t('nav.ai')}</span>
          <span className="absolute top-2 right-2 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
        </button>
        <button
          onClick={() => setViewMode('games')}
          className={`relative flex flex-col items-center p-2 rounded-xl transition-colors ${viewMode === 'games' ? 'text-pink-600 bg-pink-50' : 'text-gray-500'}`}
        >
          <Gamepad2 className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">{t('nav.games')}</span>
          <span className="absolute top-2 right-2 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
        </button>
        <button
          onClick={() => currentUser ? setViewMode('profile') : setShowLoginModal(true)}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${viewMode === 'profile' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">{t('nav.profile')}</span>
        </button>
      </nav>

      <div className="h-16 md:hidden"></div> {/* Spacer for bottom nav */}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('auth.register')}</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleRegister}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.username')} *
                </label>
                <input
                  type="text"
                  value={registerUsername}
                  onChange={(e) => setRegisterUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('auth.placeholderUsername')}
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.email')} *
                </label>
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('auth.placeholderEmail')}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.password')} *
                </label>
                <div className="relative">
                  <input
                    type={showRegisterPassword ? "text" : "password"}
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                    placeholder={t('auth.password').toLowerCase() + '...'}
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
                  {t('auth.confirmPassword')} *
                </label>
                <input
                  type="password"
                  value={registerConfirmPassword}
                  onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('auth.confirmPassword') + '...'}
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

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {forgotPasswordStep === 1 && 'Şifremi Unuttum'}
              {forgotPasswordStep === 2 && 'Doğrulama Kodu'}
              {forgotPasswordStep === 3 && 'Yeni Şifre Belirle'}
            </h2>

            {/* Progress indicator */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${forgotPasswordStep >= 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
                <div className={`w-12 h-1 ${forgotPasswordStep >= 2 ? 'bg-orange-500' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${forgotPasswordStep >= 2 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
                <div className={`w-12 h-1 ${forgotPasswordStep >= 3 ? 'bg-orange-500' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${forgotPasswordStep >= 3 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Step 1: Email */}
            {forgotPasswordStep === 1 && (
              <form onSubmit={handleForgotPasswordStep1}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Adresi
                  </label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    placeholder="ornek@email.com"
                    autoFocus
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    📧 Email adresinize 6 haneli doğrulama kodu göndereceğiz
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPasswordModal(false)
                      setForgotPasswordStep(1)
                      setForgotEmail('')
                      setError('')
                      setShowLoginModal(true)
                    }}
                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-lg transition-all font-medium disabled:opacity-50"
                  >
                    {loading ? 'Gönderiliyor...' : 'Kod Gönder'}
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Code Verification */}
            {forgotPasswordStep === 2 && (
              <form onSubmit={handleForgotPasswordStep2}>
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-700">
                    📧 <strong>{forgotEmail}</strong> adresine kod gönderildi
                  </p>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Doğrulama Kodu
                  </label>
                  <input
                    type="text"
                    value={forgotCode}
                    onChange={(e) => setForgotCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-center text-2xl font-bold tracking-widest"
                    placeholder="000000"
                    maxLength="6"
                    autoFocus
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    ⏰ Kod 10 dakika geçerlidir
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordStep(1)
                      setForgotCode('')
                      setError('')
                    }}
                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                  >
                    Geri
                  </button>
                  <button
                    type="submit"
                    disabled={loading || forgotCode.length !== 6}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-lg transition-all font-medium disabled:opacity-50"
                  >
                    {loading ? 'Doğrulanıyor...' : 'Doğrula'}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: New Password */}
            {forgotPasswordStep === 3 && (
              <form onSubmit={handleForgotPasswordStep3}>
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700">
                    ✓ Kod doğrulandı: <strong>{forgotPasswordUser?.username}</strong>
                  </p>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Yeni Şifre
                  </label>
                  <input
                    type="password"
                    value={forgotNewPassword}
                    onChange={(e) => setForgotNewPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    placeholder="Yeni şifrenizi girin"
                    autoFocus
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Yeni Şifre (Tekrar)
                  </label>
                  <input
                    type="password"
                    value={forgotConfirmPassword}
                    onChange={(e) => setForgotConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    placeholder="Yeni şifrenizi tekrar girin"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordStep(2)
                      setForgotNewPassword('')
                      setForgotConfirmPassword('')
                      setError('')
                    }}
                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
                  >
                    Geri
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-lg transition-all font-medium disabled:opacity-50"
                  >
                    {loading ? 'Kaydediliyor...' : 'Şifreyi Sıfırla'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('auth.login')}</h2>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.username')} *
                </label>
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('auth.placeholderUsername')}
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('auth.password')} *
                </label>
                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                    placeholder={t('auth.placeholderPassword')}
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
              {/* Password Reset Link - DISABLED TEMPORARILY
              <div className="mb-4" style={{ textAlign: 'right', marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false)
                    setLoginUsername('')
                    setLoginPassword('')
                    setError('')
                    setShowForgotPasswordModal(true)
                  }}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline"
                >
                  Şifremi Unuttum
                </button>
              </div>
              */}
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
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all font-medium disabled:opacity-50"
                >
                  {loading ? t('common.loading') : t('auth.login')}
                </button>
              </div>
            </form>
            <div className="mt-4 flex flex-col items-center space-y-2 text-sm">
              <div className="text-gray-600">
                {t('auth.noAccount')}{' '}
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
                  {t('auth.registerNow')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{t('teamForm.title')}</h2>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleCreateTeam}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('teamForm.name')} *
                </label>
                <input
                  type="text"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('teamForm.placeholderName')}
                  autoFocus
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('teamForm.number')} *
                </label>
                <input
                  type="number"
                  value={newTeamNumber}
                  onChange={(e) => setNewTeamNumber(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder={t('teamForm.placeholderNumber')}
                  min="1"
                  max="20000"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('teamForm.description')}
                </label>
                <textarea
                  value={newTeamDescription}
                  onChange={(e) => setNewTeamDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  placeholder={t('teamForm.placeholderDescription')}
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
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg transition-all font-medium disabled:opacity-50 shadow-md"
                >
                  {loading ? t('common.loading') : t('teamForm.create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Beta Warning Popup */}
      {showBetaWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Beta Sürüm</h2>
                    <p className="text-sm text-yellow-100">Versiyon {APP_VERSION}</p>
                  </div>
                </div>
                <button
                  onClick={closeBetaWarning}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-yellow-600" />
                  Geliştirme Aşamasında
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  DashFRC şu anda <strong>beta aşamasında</strong> olup aktif olarak geliştirilmektedir.
                  Bazı özellikler eksik veya hatalı olabilir.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 flex items-center">
                  📋 Bilmeniz Gerekenler:
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Verileriniz güvenli bir şekilde saklanmaktadır</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      Hatalarla karşılaşırsanız{' '}
                      <a
                        href="https://github.com/lofnyy/dashfrc/issues/new?title=Hata%20Bildirimi&body=**Hata%20Açıklaması:**%0A%0A**Adımlar:**%0A1.%20%0A2.%20%0A3.%20%0A%0A**Beklenen%20Davranış:**%0A%0A**Gerçekleşen%20Davranış:**%0A%0A**Tarayıcı:**%20%0A**Versiyon:**%20v0.28.1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-semibold underline"
                      >
                        buradan bildirin
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Yeni özellikler düzenli olarak eklenmektedir</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Geri bildirimleriniz bizim için çok değerli!</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  💡 <strong>İpucu:</strong> Bu uyarı her yeni sürümde bir kez gösterilir.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
              <button
                onClick={closeBetaWarning}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg transition-all font-medium shadow-lg"
              >
                Anladım, Devam Et
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
