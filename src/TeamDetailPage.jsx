import { useState, useEffect } from 'react'
import { Users, Calendar, CheckSquare, Plus, ArrowLeft, Trash2, Crown, X, MessageSquare, Heart, Send, BookOpen, UserCheck, UserX, Bell, UserMinus, Edit, Settings, Kanban, Gamepad2 } from 'lucide-react'
import { taskAPI, postAPI, teamAPI, teamLandingPageAPI } from './api'
import TutorialsPage from './TutorialsPage'
import TeamLandingPageEditor from './TeamLandingPageEditor'
import TeamSettingsPage from './TeamSettingsPage'
import TaskManagementBoard from './TaskManagementBoard'

export default function TeamDetailPage({ team, currentUser, users, onBack, onLeaveTeam, onDeleteTeam }) {
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDate, setNewTaskDate] = useState('')
  const [newTaskEndDate, setNewTaskEndDate] = useState('')
  const [newTaskColor, setNewTaskColor] = useState('#3B82F6')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null)
  const [showSocialFeed, setShowSocialFeed] = useState(false)
  const [showTutorials, setShowTutorials] = useState(false)
  const [showJoinRequests, setShowJoinRequests] = useState(false)
  const [showLandingPageEditor, setShowLandingPageEditor] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showTaskBoard, setShowTaskBoard] = useState(false)
  const [showGames, setShowGames] = useState(false)
  const [cameFromSettings, setCameFromSettings] = useState(false)
  const [landingPage, setLandingPage] = useState(null)
  const [posts, setPosts] = useState([])
  const [tasks, setTasks] = useState([])
  const [joinRequests, setJoinRequests] = useState([])
  const [newPostContent, setNewPostContent] = useState('')
  const [loading, setLoading] = useState(false)

  // Last read time for chat notifications
  const [lastReadTime, setLastReadTime] = useState(() => {
    return localStorage.getItem(`lastReadTime_${team.id}`) || new Date(0).toISOString()
  })

  // Calculate unread messages
  const unreadCount = posts.filter(post => new Date(post.createdAt) > new Date(lastReadTime)).length

  // Update last read time when opening chat
  useEffect(() => {
    if (showSocialFeed) {
      const now = new Date().toISOString()
      setLastReadTime(now)
      localStorage.setItem(`lastReadTime_${team.id}`, now)
    }
  }, [showSocialFeed, posts.length]) // Update when chat opens or new posts arrive while open

  // Load tasks and posts from API
  useEffect(() => {
    loadData()
  }, [team.id])

  const loadData = async () => {
    try {
      const promises = [
        taskAPI.getAll(team.id),
        postAPI.getAll(team.id),
        teamLandingPageAPI.get(team.id)
      ]

      // Load join requests if owner
      if (isTeamOwner) {
        promises.push(teamAPI.getJoinRequests(team.id))
      }

      const results = await Promise.all(promises)
      setTasks(results[0])
      setPosts(results[1])
      setLandingPage(results[2])
      if (isTeamOwner && results[3]) {
        setJoinRequests(results[3])
      }
    } catch (error) {
      console.error('Veri yüklenirken hata:', error)
    }
  }

  const handleApproveRequest = async (requestId) => {
    try {
      // Optimistic update: Remove from list immediately
      setJoinRequests(prev => prev.filter(req => req.id !== requestId))

      const result = await teamAPI.approveJoinRequest(requestId, team.id, currentUser.id)

      // Reload data to be sure, but we already updated UI
      loadData()

      // Show success message only if it's a real success, not "already member" info
      if (result && result.message) {
        // Optional: show toast instead of alert for better UX
        // alert(result.message) 
      }
    } catch (error) {
      // If error, reload data to sync with server
      loadData()
      alert(error.message)
    }
  }

  const handleRejectRequest = async (requestId) => {
    try {
      // Optimistic update
      setJoinRequests(prev => prev.filter(req => req.id !== requestId))

      await teamAPI.rejectJoinRequest(requestId, team.id, currentUser.id)
      loadData()
    } catch (error) {
      loadData()
      alert(error.message)
    }
  }

  const handleRemoveMember = async (memberId) => {
    if (!confirm('Bu üyeyi takımdan atmak istediğinize emin misiniz?')) return

    try {
      await teamAPI.removeMember(team.id, memberId, currentUser.id)
      // Reload page to update member list
      window.location.reload()
    } catch (error) {
      alert(error.message)
    }
  }

  const getUserById = (userId) => users.find(u => u.id === userId)
  const isTeamOwner = team.createdBy === currentUser?.id
  const isMember = isTeamOwner || team.members?.includes(currentUser?.id)
  const teamTasks = tasks.filter(t => t.teamId === team.id)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newTaskTitle.trim() || !newTaskDate) return

    // Validate end date
    if (newTaskEndDate && newTaskEndDate < newTaskDate) {
      alert('Bitiş tarihi başlangıç tarihinden önce olamaz!')
      return
    }

    setLoading(true)

    try {
      const newTask = await taskAPI.create(
        team.id,
        newTaskTitle.trim(),
        newTaskDate,
        newTaskEndDate || null,
        newTaskColor,
        currentUser.id
      )

      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setNewTaskDate('')
      setNewTaskEndDate('')
      setNewTaskColor('#3B82F6')
      setSelectedCalendarDate(null)
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDayClick = (date) => {
    if (!date) return
    // Format date as YYYY-MM-DD in local timezone (not UTC)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const dateStr = `${year}-${month}-${day}`

    // Smart date selection logic:
    // 1. If no start date, set start date
    // 2. If start date exists but no end date, set end date
    // 3. If both exist, reset and set new start date
    if (!newTaskDate) {
      setNewTaskDate(dateStr)
      setSelectedCalendarDate(date)
    } else if (!newTaskEndDate) {
      // If clicked date is before start date, swap them
      if (dateStr < newTaskDate) {
        setNewTaskEndDate(newTaskDate)
        setNewTaskDate(dateStr)
      } else {
        setNewTaskEndDate(dateStr)
      }
      setSelectedCalendarDate(date)
    } else {
      // Both dates exist, reset and start new selection
      setNewTaskDate(dateStr)
      setNewTaskEndDate('')
      setSelectedCalendarDate(date)
    }
  }

  const handleAddPost = async (e) => {
    e.preventDefault()
    if (!newPostContent.trim()) return
    setLoading(true)

    try {
      const newPost = await postAPI.create(
        team.id,
        newPostContent.trim(),
        currentUser.id
      )

      setPosts([newPost, ...posts])
      setNewPostContent('')
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLikePost = async (postId) => {
    try {
      await postAPI.like(postId, currentUser.id)

      setPosts(posts.map(post => {
        if (post.id === postId) {
          const likes = post.likes || []
          const hasLiked = likes.includes(currentUser.id)
          return {
            ...post,
            likes: hasLiked
              ? likes.filter(id => id !== currentUser.id)
              : [...likes, currentUser.id]
          }
        }
        return post
      }))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleDeletePost = async (postId) => {
    if (!confirm('Bu gönderiyi silmek istediğinizden emin misiniz?')) return

    try {
      await postAPI.delete(postId, currentUser.id)
      setPosts(posts.filter(post => post.id !== postId))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleToggleTask = async (taskId) => {
    try {
      await taskAPI.toggle(taskId)

      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, completed: task.completed === 1 ? 0 : 1 } : task
      ))
    } catch (error) {
      alert(error.message)
    }
  }

  const handleDeleteTask = async (taskId) => {
    try {
      await taskAPI.delete(taskId)
      setTasks(tasks.filter(task => task.id !== taskId))
    } catch (error) {
      alert(error.message)
    }
  }

  // Calendar helper functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Add days of month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' })
  }

  const isSameDay = (date1, date2) => {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
  }

  const getTasksForDate = (date) => {
    if (!date) return []
    const dateStr = date.toISOString().split('T')[0]
    return teamTasks.filter(task => {
      const startDate = task.date
      const endDate = task.endDate || task.date
      return dateStr >= startDate && dateStr <= endDate
    })
  }

  const changeMonth = (delta) => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + delta, 1))
  }

  const days = getDaysInMonth(selectedDate)
  const weekDays = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']

  // Show landing page editor if owner wants to edit
  if (showLandingPageEditor) {
    return (
      <TeamLandingPageEditor
        team={team}
        onBack={() => {
          setShowLandingPageEditor(false)
          // If we came from settings, go back to settings
          if (cameFromSettings) {
            setShowSettings(true)
            setCameFromSettings(false)
          }
        }}
      />
    )
  }

  // Show settings page if owner wants to edit
  if (showSettings) {
    return (
      <TeamSettingsPage
        team={team}
        currentUser={currentUser}
        users={users}
        onBack={() => setShowSettings(false)}
        onUpdate={() => {
          loadData()
          window.location.reload()
        }}
        onDelete={() => {
          onDeleteTeam(team.id)
          onBack()
        }}
        onEditLandingPage={() => {
          setCameFromSettings(true)
          setShowLandingPageEditor(true)
        }}
      />
    )
  }

  // Show custom landing page for non-members if active
  if (!isMember && landingPage?.is_active) {
    const customContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
            ${landingPage.css_content}
          </style>
        </head>
        <body>
          ${landingPage.html_content}
          <script>
            ${landingPage.js_content}
          </script>
        </body>
      </html>
    `

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Geri</span>
              </button>
              <div className="text-center">
                <h1 className="text-2xl font-bold">{team.name}</h1>
                <p className="text-sm text-blue-100">#{team.number}</p>
              </div>
              <div className="w-24"></div>
            </div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <iframe
            srcDoc={customContent}
            className="w-full min-h-screen border-0"
            title="Team Landing Page"
            sandbox="allow-scripts"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg z-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col space-y-4">
            {/* Top Row: Back, Title, Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                  title="Ana Sayfaya Dön"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-blue-100">DashFRC</span>
                    <span className="text-blue-200">/</span>
                    <span className="text-sm text-blue-100">Takım Detay</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold">{team.name}</h1>
                    <span className="px-3 py-1 bg-white bg-opacity-20 text-sm font-bold rounded-full">
                      #{team.number}
                    </span>
                    {isTeamOwner && (
                      <span className="inline-flex items-center px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                        <Crown className="w-3 h-3 mr-1" />
                        Kurucu
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-blue-100">Üye Sayısı</p>
                  <p className="text-xl font-bold">{team.members.length}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-blue-100">Görev Sayısı</p>
                  <p className="text-xl font-bold">{teamTasks.length}</p>
                </div>
              </div>
            </div>

            {/* Bottom Row: Navigation Buttons */}
            {isMember && (
              <div className="flex justify-center space-x-2 sm:space-x-4 overflow-x-auto pb-2 sm:pb-0">
                <button
                  onClick={() => {
                    setShowSocialFeed(false)
                    setShowTaskBoard(false)
                    setShowGames(false)
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${!showSocialFeed && !showTaskBoard && !showGames
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Takım & Görevler</span>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setShowTaskBoard(true)
                    setShowSocialFeed(false)
                    setShowGames(false)
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${showTaskBoard
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <Kanban className="w-5 h-5" />
                    <span>Görev Panosu</span>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setShowSocialFeed(true)
                    setShowTaskBoard(false)
                    setShowGames(false)
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${showSocialFeed
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5" />
                    <span>Takım Sohbeti</span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => {
                    setShowGames(true)
                    setShowTaskBoard(false)
                    setShowSocialFeed(false)
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${showGames
                    ? 'bg-white text-pink-600 shadow-lg'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <Gamepad2 className="w-5 h-5" />
                    <span>Takım Oyunları</span>
                  </div>
                </button>
                <button
                  onClick={() => setShowTutorials(true)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all shadow-lg whitespace-nowrap ${showTaskBoard
                    ? 'bg-white/10 text-white hover:bg-white/20'
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Takım Eğitimleri</span>
                  </div>
                </button>
                {isTeamOwner && (
                  <button
                    onClick={() => setShowSettings(true)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all shadow-lg relative whitespace-nowrap ${showTaskBoard
                      ? 'bg-white/10 text-white hover:bg-white/20'
                      : 'bg-gradient-to-r from-gray-700 to-gray-900 text-white hover:from-gray-800 hover:to-black'
                      }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Settings className="w-5 h-5" />
                      <span>Takım Yönetimi</span>
                      {joinRequests.length > 0 && (
                        <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                          {joinRequests.length}
                        </span>
                      )}
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Show Tutorials Page if active */}
      {showTutorials ? (
        <TutorialsPage
          currentUser={currentUser}
          onBack={() => setShowTutorials(false)}
          type="team"
          teamId={team.id}
        />
      ) : (
        <>
          {/* Main Content */}
          <div className={showTaskBoard ? "w-full h-[calc(100vh-140px)] flex flex-col" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"}>
            {/* Show tabs only for team members */}
            {!isMember && (
              <div className="text-center py-12 bg-white rounded-xl shadow-md">
                <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Takıma Katılın</h3>
                <p className="text-gray-500">
                  Takım içeriğini görmek için önce takıma katılmanız gerekiyor.
                </p>
              </div>
            )}

            {isMember && showTaskBoard ? (
              /* Task Board View */
              <TaskManagementBoard
                team={team}
                currentUser={currentUser}
                users={users}
              />
            ) : isMember && showGames ? (
              /* Games View */
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center mb-6">
                    <Gamepad2 className="w-8 h-8 text-pink-500 mr-3" />
                    <h2 className="text-2xl font-bold text-gray-900">Takım Oyunları</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Game Card 1 */}
                    <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                        <MessageSquare className="w-6 h-6 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Kelime Oyunu</h3>
                      <p className="text-gray-600 text-sm mb-4">Takım arkadaşlarınla kelime türetme yarışması.</p>
                      <button className="w-full py-2 bg-purple-600 text-white rounded-lg font-medium opacity-50 cursor-not-allowed">
                        Yakında
                      </button>
                    </div>

                    {/* Game Card 2 */}
                    <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">FRC Trivia</h3>
                      <p className="text-gray-600 text-sm mb-4">FRC kuralları ve tarihi hakkında bilgi yarışması.</p>
                      <button className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium opacity-50 cursor-not-allowed">
                        Yakında
                      </button>
                    </div>

                    {/* Game Card 3 */}
                    <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                        <CheckSquare className="w-6 h-6 text-green-600" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Görev Yarışı</h3>
                      <p className="text-gray-600 text-sm mb-4">En çok görevi kim tamamlayacak?</p>
                      <button className="w-full py-2 bg-green-600 text-white rounded-lg font-medium opacity-50 cursor-not-allowed">
                        Yakında
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : isMember && showSocialFeed ? (
              /* WhatsApp-Style Chat View */
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-md flex flex-col" style={{ height: 'calc(100vh - 300px)' }}>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-xl">
                    <h2 className="text-lg font-bold flex items-center">
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Takım Sohbeti
                    </h2>
                    <p className="text-sm text-blue-100">{team.members.length} üye</p>
                  </div>

                  {/* Messages Area (Scrollable) */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                    {posts.length === 0 ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <h3 className="text-xl font-semibold text-gray-600 mb-2">Henüz mesaj yok</h3>
                          <p className="text-gray-500">İlk mesajı sen gönder!</p>
                        </div>
                      </div>
                    ) : (
                      posts.map(post => {
                        const author = getUserById(post.createdBy)
                        const isOwnMessage = post.createdBy === currentUser.id
                        const timeAgo = new Date(post.createdAt).toLocaleTimeString('tr-TR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })

                        return (
                          <div
                            key={post.id}
                            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                          >
                            {!isOwnMessage && (
                              <div className="flex items-start space-x-2 max-w-[70%]">
                                {/* Avatar */}
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                                  {author?.username.charAt(0).toUpperCase()}
                                </div>

                                {/* Message Bubble */}
                                <div>
                                  <p className="text-xs font-semibold text-gray-700 mb-1">
                                    {author?.username}
                                  </p>
                                  <div className="bg-white rounded-lg rounded-tl-none px-4 py-2 shadow-sm">
                                    <p className="text-sm text-gray-900 whitespace-pre-wrap break-words">{post.content}</p>
                                    <div className="flex items-center justify-between mt-1">
                                      <span className="text-xs text-gray-500">{timeAgo}</span>
                                      {post.createdBy === currentUser.id && (
                                        <button
                                          onClick={() => handleDeletePost(post.id)}
                                          className="ml-2 text-red-500 hover:text-red-700"
                                          title="Sil"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {isOwnMessage && (
                              <div className="max-w-[70%]">
                                <div className="bg-blue-500 text-white rounded-lg rounded-tr-none px-4 py-2 shadow-sm">
                                  <p className="text-sm whitespace-pre-wrap break-words">{post.content}</p>
                                  <div className="flex items-center justify-between mt-1">
                                    <span className="text-xs opacity-75">{timeAgo}</span>
                                    <button
                                      onClick={() => handleDeletePost(post.id)}
                                      className="ml-2 text-white hover:text-red-200"
                                      title="Sil"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )
                      })
                    )}
                  </div>

                  {/* Input Area (Sticky Bottom) */}
                  <div className="border-t border-gray-200 bg-white p-4 rounded-b-xl">
                    <form onSubmit={handleAddPost} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        placeholder="Mesaj yaz..."
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        autoComplete="off"
                      />
                      <button
                        type="submit"
                        disabled={!newPostContent.trim()}
                        className="p-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-colors shadow-md"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            ) : isMember ? (
              /* Team & Tasks View */
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left Sidebar - Team Members */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-blue-500" />
                      Takım Üyeleri
                    </h2>
                    <div className="space-y-3">
                      {team.members.map(memberId => {
                        const member = getUserById(memberId)
                        const isCreator = memberId === team.createdBy

                        return member ? (
                          <div
                            key={memberId}
                            className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <div className="flex items-center space-x-3 flex-1 min-w-0">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                {member.username.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 truncate">{member.username}</p>
                                {isCreator && (
                                  <span className="inline-flex items-center text-xs text-yellow-700">
                                    <Crown className="w-3 h-3 mr-1" />
                                    Kurucu
                                  </span>
                                )}
                              </div>
                            </div>
                            {isTeamOwner && !isCreator && (
                              <button
                                onClick={() => handleRemoveMember(memberId)}
                                className="flex items-center space-x-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm font-medium"
                                title="Takımdan At"
                              >
                                <UserMinus className="w-4 h-4" />
                                <span>At</span>
                              </button>
                            )}
                          </div>
                        ) : null
                      })}
                    </div>

                    {/* Leave Team Button */}
                    {currentUser && !isTeamOwner && isMember && (
                      <button
                        onClick={() => {
                          if (confirm('Takımdan ayrılmak istediğinizden emin misiniz?')) {
                            onLeaveTeam(team.id)
                            onBack()
                          }
                        }}
                        className="w-full mt-4 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors font-medium text-sm"
                      >
                        Takımdan Ayrıl
                      </button>
                    )}

                    {/* Delete Team Button */}
                    {isTeamOwner && (
                      <button
                        onClick={() => {
                          if (confirm('Bu takımı silmek istediğinizden emin misiniz?')) {
                            onDeleteTeam(team.id)
                            onBack()
                          }
                        }}
                        className="w-full mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium text-sm flex items-center justify-center space-x-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Takımı Sil</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Middle - Calendar */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-gray-900 flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                        Takvim
                      </h2>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => changeMonth(-1)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          ←
                        </button>
                        <span className="text-sm font-medium px-4">{formatDate(selectedDate)}</span>
                        <button
                          onClick={() => changeMonth(1)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          →
                        </button>
                      </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-2 relative">
                      {/* Week day headers */}
                      {weekDays.map((day, i) => (
                        <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2" style={{ gridRow: 1, gridColumn: i + 1 }}>
                          {day}
                        </div>
                      ))}

                      {/* Calendar days */}
                      {days.map((day, index) => {
                        const row = Math.floor(index / 7) + 2
                        const col = (index % 7) + 1

                        if (!day) {
                          return <div key={`empty-${index}`} className="aspect-square" style={{ gridRow: row, gridColumn: col }} />
                        }

                        const dayTasks = getTasksForDate(day)
                        const isToday = isSameDay(day, new Date())
                        const isSelected = selectedCalendarDate && isSameDay(day, selectedCalendarDate)

                        // Only show single-day tasks in the day cell
                        const singleDayTasks = dayTasks.filter(task => !task.endDate || task.endDate === task.date)

                        return (
                          <div
                            key={index}
                            onClick={() => handleDayClick(day)}
                            className={`aspect-square p-2 rounded-lg border-2 transition-all cursor-pointer relative ${isSelected
                              ? 'border-green-500 bg-green-50 ring-2 ring-green-300'
                              : isToday
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                              }`}
                            style={{ gridRow: row, gridColumn: col }}
                          >
                            <div className="text-sm font-semibold text-gray-900">
                              {day.getDate()}
                              {isSelected && <span className="ml-1 text-green-600">✓</span>}
                            </div>
                            {singleDayTasks.length > 0 && (
                              <div className="mt-1 space-y-1">
                                {singleDayTasks.slice(0, 1).map(task => {
                                  const taskColor = task.color || '#3B82F6'
                                  return (
                                    <div
                                      key={task.id}
                                      className={`text-xs px-1 py-0.5 rounded truncate ${task.completed === 1
                                        ? 'bg-green-100 text-green-700 line-through'
                                        : ''
                                        }`}
                                      style={task.completed !== 1 ? { backgroundColor: taskColor + '20', color: taskColor } : {}}
                                      title={task.title}
                                    >
                                      {task.title}
                                    </div>
                                  )
                                })}
                                {singleDayTasks.length > 1 && (
                                  <div className="text-xs text-gray-500">+{singleDayTasks.length - 1}</div>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}

                      {/* Multi-day event strips (Grid Items) */}
                      {(() => {
                        const multiDayEvents = teamTasks.filter(task => task.endDate && task.endDate !== task.date)
                        const eventRows = []

                        multiDayEvents.forEach(task => {
                          const startDate = new Date(task.date + 'T00:00:00')
                          const endDate = new Date(task.endDate + 'T00:00:00')

                          // Find which row and column this event starts
                          const startIndex = days.findIndex(d => d && isSameDay(d, startDate))
                          const endIndex = days.findIndex(d => d && isSameDay(d, endDate))

                          if (startIndex === -1 || endIndex === -1) return

                          const startRow = Math.floor(startIndex / 7)
                          const endRow = Math.floor(endIndex / 7)
                          const startCol = startIndex % 7
                          const endCol = endIndex % 7

                          // Handle events that span multiple weeks
                          for (let row = startRow; row <= endRow; row++) {
                            const colStart = row === startRow ? startCol : 0
                            const colEnd = row === endRow ? endCol : 6
                            const span = colEnd - colStart + 1

                            eventRows.push({
                              task,
                              row,
                              colStart,
                              span,
                              isFirst: row === startRow,
                              isLast: row === endRow
                            })
                          }
                        })

                        return eventRows.map((event, idx) => {
                          const taskColor = event.task.color || '#3B82F6'

                          return (
                            <div
                              key={`${event.task.id}-${event.row}`}
                              className="text-xs font-medium px-2 py-1 text-white truncate pointer-events-auto cursor-pointer self-start mt-8 mx-1 shadow-sm"
                              style={{
                                backgroundColor: taskColor,
                                gridRow: event.row + 2,
                                gridColumn: `${event.colStart + 1} / span ${event.span}`,
                                borderRadius: event.isFirst && event.isLast
                                  ? '0.375rem'
                                  : event.isFirst
                                    ? '0.375rem 0 0 0.375rem'
                                    : event.isLast
                                      ? '0 0.375rem 0.375rem 0'
                                      : '0',
                                zIndex: 10
                              }}
                              title={`${event.task.title} (${event.task.date} - ${event.task.endDate})`}
                            >
                              {event.isFirst && '📅 '}{event.task.title}{event.isLast && ' ✓'}
                            </div>
                          )
                        })
                      })()}
                    </div>
                  </div>
                </div>

                {/* Right Sidebar - Tasks */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                      <CheckSquare className="w-5 h-5 mr-2 text-blue-500" />
                      Görevler
                    </h2>

                    {/* Add Task Form */}
                    <form onSubmit={handleSubmit} className="mb-6 space-y-3">
                      <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Görev başlığı"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <div className="space-y-2">
                        <label className="text-xs text-gray-600 font-medium">Başlangıç Tarihi</label>
                        <input
                          type="date"
                          value={newTaskDate}
                          onChange={(e) => setNewTaskDate(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-gray-600 font-medium">Bitiş Tarihi (opsiyonel)</label>
                        <input
                          type="date"
                          value={newTaskEndDate}
                          onChange={(e) => setNewTaskEndDate(e.target.value)}
                          min={newTaskDate}
                          placeholder="Çok günlü etkinlikler için"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-gray-600 font-medium">Renk</label>
                        <div className="flex gap-2 flex-wrap">
                          {[
                            { name: 'Mavi', value: '#3B82F6' },
                            { name: 'Yeşil', value: '#10B981' },
                            { name: 'Kırmızı', value: '#EF4444' },
                            { name: 'Mor', value: '#8B5CF6' },
                            { name: 'Turuncu', value: '#F59E0B' },
                            { name: 'Pembe', value: '#EC4899' },
                            { name: 'Turkuaz', value: '#06B6D4' },
                            { name: 'Gri', value: '#6B7280' }
                          ].map(color => (
                            <button
                              key={color.value}
                              type="button"
                              onClick={() => setNewTaskColor(color.value)}
                              className={`w-8 h-8 rounded-full transition-all ${newTaskColor === color.value
                                ? 'ring-2 ring-offset-2 ring-gray-400 scale-110'
                                : 'hover:scale-105'
                                }`}
                              style={{ backgroundColor: color.value }}
                              title={color.name}
                            />
                          ))}
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Görev Ekle</span>
                      </button>
                    </form>

                    {/* Tasks List */}
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {teamTasks.length === 0 ? (
                        <p className="text-sm text-gray-500 text-center py-4">Henüz görev yok</p>
                      ) : (
                        teamTasks
                          .sort((a, b) => new Date(a.date) - new Date(b.date))
                          .map(task => {
                            const creator = getUserById(task.createdBy)
                            return (
                              <div
                                key={task.id}
                                className={`p-3 rounded-lg border-2 transition-all ${task.completed === 1
                                  ? 'bg-green-50 border-green-200'
                                  : 'bg-white border-gray-200'
                                  }`}
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex items-start space-x-2 flex-1">
                                    <input
                                      type="checkbox"
                                      checked={task.completed === 1}
                                      onChange={() => handleToggleTask(task.id)}
                                      className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                    />
                                    <div className="flex-1">
                                      <p className={`text-sm font-medium ${task.completed === 1 ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                        {task.title}
                                      </p>
                                      <p className="text-xs text-gray-500 mt-1">
                                        {new Date(task.date).toLocaleDateString('tr-TR')}
                                      </p>
                                      {creator && (
                                        <p className="text-xs text-gray-400 mt-1">
                                          {creator.username}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )
                          })
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </>
      )}

      {/* Join Requests Modal */}
      {showJoinRequests && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Bell className="w-6 h-6 mr-2 text-purple-500" />
                Katılma İstekleri
                {joinRequests.length > 0 && (
                  <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-700 text-sm font-bold rounded-full">
                    {joinRequests.length}
                  </span>
                )}
              </h2>
              <button
                onClick={() => setShowJoinRequests(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6">
              {joinRequests.length === 0 ? (
                <div className="text-center py-12">
                  <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Bekleyen katılma isteği yok</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {joinRequests.map(request => (
                    <div
                      key={request.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                            <Users className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{request.user?.username}</p>
                            <p className="text-sm text-gray-500">{request.user?.email}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(request.created_at).toLocaleDateString('tr-TR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApproveRequest(request.id)}
                            className="flex items-center space-x-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
                            title="Onayla"
                          >
                            <UserCheck className="w-4 h-4" />
                            <span>Onayla</span>
                          </button>
                          <button
                            onClick={() => handleRejectRequest(request.id)}
                            className="flex items-center space-x-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium"
                            title="Reddet"
                          >
                            <UserX className="w-4 h-4" />
                            <span>Reddet</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
