import { useState, useEffect } from 'react'
import { Users, Calendar, CheckSquare, Plus, ArrowLeft, Trash2, Crown, X, MessageSquare, Heart, Send, BookOpen, UserCheck, UserX, Bell, UserMinus, Edit, Settings, Kanban } from 'lucide-react'
import { taskAPI, postAPI, teamAPI, teamLandingPageAPI } from './api'
import TutorialsPage from './TutorialsPage'
import TeamLandingPageEditor from './TeamLandingPageEditor'
import TeamSettingsPage from './TeamSettingsPage'
import TaskManagementBoard from './TaskManagementBoard'
import { usePermissions } from './usePermissions'

export default function TeamDetailPage({ team, currentUser, users, onBack, onLeaveTeam, onDeleteTeam }) {
  const { hasPermission, isOwner } = usePermissions(currentUser, team)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDate, setNewTaskDate] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null)
  const [showSocialFeed, setShowSocialFeed] = useState(false)
  const [showTutorials, setShowTutorials] = useState(false)
  const [showJoinRequests, setShowJoinRequests] = useState(false)
  const [showLandingPageEditor, setShowLandingPageEditor] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showTaskBoard, setShowTaskBoard] = useState(false)
  const [landingPage, setLandingPage] = useState(null)
  const [posts, setPosts] = useState([])
  const [tasks, setTasks] = useState([])
  const [joinRequests, setJoinRequests] = useState([])
  const [newPostContent, setNewPostContent] = useState('')
  const [loading, setLoading] = useState(false)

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
      await teamAPI.approveJoinRequest(requestId, team.id, currentUser.id)
      // Reload data
      await loadData()
      alert('Katılma isteği onaylandı!')
    } catch (error) {
      alert(error.message)
    }
  }

  const handleRejectRequest = async (requestId) => {
    try {
      await teamAPI.rejectJoinRequest(requestId, team.id, currentUser.id)
      // Reload data
      await loadData()
      alert('Katılma isteği reddedildi.')
    } catch (error) {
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
  const isTeamOwner = isOwner
  const isMember = isTeamOwner || team.members?.includes(currentUser?.id)
  const canManageTeam = hasPermission('manage_team')
  const canManageMembers = hasPermission('manage_members')
  const canManageTasks = hasPermission('manage_tasks')
  const canManagePosts = hasPermission('manage_posts')
  const teamTasks = tasks.filter(t => t.teamId === team.id)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newTaskTitle.trim() || !newTaskDate) return
    setLoading(true)

    try {
      const newTask = await taskAPI.create(
        team.id,
        newTaskTitle.trim(),
        newTaskDate,
        currentUser.id
      )

      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setNewTaskDate('')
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
    setNewTaskDate(dateStr)
    setSelectedCalendarDate(date)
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
    return teamTasks.filter(task => task.date === dateStr)
  }

  const changeMonth = (delta) => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + delta, 1))
  }

  const days = getDaysInMonth(selectedDate)
  const weekDays = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']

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
        onEditLandingPage={() => setShowLandingPageEditor(true)}
      />
    )
  }

  // Show landing page editor if owner wants to edit
  if (showLandingPageEditor) {
    return (
      <TeamLandingPageEditor
        team={team}
        onBack={() => setShowLandingPageEditor(false)}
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
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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
                  <h1 className="text-3xl font-bold">{team.name}</h1>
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
                {team.description && (
                  <p className="text-blue-100 mt-1">{team.description}</p>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-blue-100">Üye Sayısı</p>
                <p className="text-2xl font-bold">{team.members.length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-blue-100">Görev Sayısı</p>
                <p className="text-2xl font-bold">{teamTasks.length}</p>
              </div>
            </div>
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Toggle Buttons */}
            {/* Show tabs only for team members */}
            {isMember ? (
              <div className="mb-6 flex justify-center space-x-4">
                <button
                  onClick={() => {
                    setShowSocialFeed(false)
                    setShowTaskBoard(false)
                  }}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    !showSocialFeed && !showTaskBoard
                      ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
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
                  }}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    showTaskBoard
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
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
                  }}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    showSocialFeed
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-5 h-5" />
                    <span>Sosyal Feed</span>
                    {posts.length > 0 && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                        {posts.length}
                      </span>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => setShowTutorials(true)}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg font-medium transition-all shadow-lg"
                >
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Takım Eğitimleri</span>
                  </div>
                </button>
                {canManageTeam && (
                  <button
                    onClick={() => setShowSettings(true)}
                    className="px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white rounded-lg font-medium transition-all shadow-lg relative"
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
            ) : (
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
        ) : isMember && showSocialFeed ? (
          /* Social Feed View */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-blue-500" />
                Yeni Gönderi Paylaş
              </h2>
              <form onSubmit={handleAddPost} className="space-y-3">
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Ne düşünüyorsun?"
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
                >
                  <Send className="w-5 h-5" />
                  <span>Paylaş</span>
                </button>
              </form>
            </div>

            {/* Posts Feed */}
            <div className="space-y-4">
              {posts.length === 0 ? (
                <div className="bg-white rounded-xl shadow-md p-12 text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">Henüz gönderi yok</h3>
                  <p className="text-gray-500">İlk gönderiyi sen paylaş!</p>
                </div>
              ) : (
                posts.map(post => {
                  const author = getUserById(post.createdBy)
                  const likes = post.likes || []
                  const hasLiked = likes.includes(currentUser.id)
                  const timeAgo = new Date(post.createdAt).toLocaleString('tr-TR', {
                    day: 'numeric',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit'
                  })

                  return (
                    <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {author?.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{author?.username}</p>
                            <p className="text-sm text-gray-500">{timeAgo}</p>
                          </div>
                        </div>
                        {(post.createdBy === currentUser.id || canManagePosts) && (
                          <button
                            onClick={() => handleDeletePost(post.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                      
                      <p className="text-gray-800 mb-4 whitespace-pre-wrap">{post.content}</p>
                      
                      <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => handleLikePost(post.id)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                            hasLiked
                              ? 'bg-red-50 text-red-600'
                              : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <Heart className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
                          <span className="font-medium">{likes.length}</span>
                        </button>
                      </div>
                    </div>
                  )
                })
              )}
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
                      {canManageMembers && !isCreator && (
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
              <div className="grid grid-cols-7 gap-2">
                {/* Week day headers */}
                {weekDays.map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}
                
                {/* Calendar days */}
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />
                  }
                  
                  const dayTasks = getTasksForDate(day)
                  const isToday = isSameDay(day, new Date())
                  
                  const isSelected = selectedCalendarDate && isSameDay(day, selectedCalendarDate)
                  
                  return (
                    <div
                      key={index}
                      onClick={() => handleDayClick(day)}
                      className={`aspect-square p-2 rounded-lg border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-green-500 bg-green-50 ring-2 ring-green-300'
                          : isToday
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="text-sm font-semibold text-gray-900">
                        {day.getDate()}
                        {isSelected && <span className="ml-1 text-green-600">✓</span>}
                      </div>
                      {dayTasks.length > 0 && (
                        <div className="mt-1 space-y-1">
                          {dayTasks.slice(0, 2).map(task => (
                            <div
                              key={task.id}
                              className={`text-xs px-1 py-0.5 rounded truncate ${
                                task.completed === 1
                                  ? 'bg-green-100 text-green-700 line-through'
                                  : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              {task.title}
                            </div>
                          ))}
                          {dayTasks.length > 2 && (
                            <div className="text-xs text-gray-500">+{dayTasks.length - 2}</div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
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
              {canManageTasks && (
                <form onSubmit={handleSubmit} className="mb-6 space-y-3">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Görev başlığı"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                  <input
                    type="date"
                    value={newTaskDate}
                    onChange={(e) => setNewTaskDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Görev Ekle</span>
                  </button>
                </form>
              )}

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
                          className={`p-3 rounded-lg border-2 transition-all ${
                            task.completed === 1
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
                            {canManageTasks && (
                              <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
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
