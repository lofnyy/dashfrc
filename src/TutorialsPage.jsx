import { useState, useEffect } from 'react'
import { BookOpen, Plus, ThumbsUp, MessageCircle, Check, X, ArrowLeft, Filter, Search } from 'lucide-react'
import { tutorialAPI, adminAPI } from './api'
import TutorialDetailPage from './TutorialDetailPage'
import RichTextEditor from './RichTextEditor'
import { useLanguage } from './i18n/LanguageContext'

export default function TutorialsPage({ currentUser, onBack, type = 'general', teamId = null }) {
  const { language, t } = useLanguage()
  const [tutorials, setTutorials] = useState([])
  const [pendingTutorials, setPendingTutorials] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedTutorial, setSelectedTutorial] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)

  // Form states
  const [newTitle, setNewTitle] = useState('')
  const [newContent, setNewContent] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])

  useEffect(() => {
    loadData()
  }, [type, teamId])

  const loadData = async () => {
    try {
      const [tutorialsData, categoriesData] = await Promise.all([
        tutorialAPI.getAll(type, teamId),
        tutorialAPI.getCategories()
      ])

      setTutorials(tutorialsData)
      setCategories(categoriesData)

      // Check if admin and load pending tutorials
      if (currentUser) {
        const adminStatus = await adminAPI.isAdmin(currentUser.id)
        setIsAdmin(adminStatus)

        // Always try to load pending tutorials (API will filter based on permissions)
        try {
          const pending = await tutorialAPI.getPending(currentUser.id, teamId)
          console.log('Pending tutorials:', pending)
          console.log('Current user ID:', currentUser.id)
          console.log('Team ID:', teamId)
          console.log('Is Admin:', adminStatus)
          setPendingTutorials(pending)
        } catch (error) {
          console.error('Bekleyen eğitimler yüklenemedi:', error)
          setPendingTutorials([])
        }
      }
    } catch (error) {
      console.error('Veri yüklenirken hata:', error)
    }
  }

  const handleCreateTutorial = async (e) => {
    e.preventDefault()
    if (!newTitle.trim() || !newContent.trim()) return
    setLoading(true)

    try {
      await tutorialAPI.create(
        newTitle.trim(),
        newContent.trim(),
        type,
        teamId,
        currentUser.id,
        selectedCategories
      )

      setNewTitle('')
      setNewContent('')
      setSelectedCategories([])
      setShowCreateModal(false)
      if (type === 'team') {
        alert('Eğitim başarıyla oluşturuldu ve yayınlandı! 🎉')
      } else {
        alert('Eğitim oluşturuldu! Admin onayından sonra yayınlanacak.')
      }
      loadData()
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleApproveTutorial = async (tutorialId) => {
    try {
      await tutorialAPI.approve(tutorialId, currentUser.id)
      loadData()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleRejectTutorial = async (tutorialId) => {
    try {
      await tutorialAPI.reject(tutorialId, currentUser.id)
      loadData()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleLikeTutorial = async (tutorialId) => {
    try {
      await tutorialAPI.like(tutorialId, currentUser.id)
      loadData()
    } catch (error) {
      alert(error.message)
    }
  }

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutorial.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || tutorial.categories?.includes(selectedCategory)
    return matchesSearch && matchesCategory
  })

  // If viewing tutorial detail
  if (selectedTutorial) {
    return (
      <TutorialDetailPage
        tutorial={selectedTutorial}
        currentUser={currentUser}
        onBack={() => {
          setSelectedTutorial(null)
          loadData()
        }}
        onDelete={() => {
          setSelectedTutorial(null)
          loadData()
        }}
        onApprove={() => {
          handleApproveTutorial(selectedTutorial.id)
          setSelectedTutorial(null)
        }}
        onReject={() => {
          handleRejectTutorial(selectedTutorial.id)
          setSelectedTutorial(null)
        }}
        isAdmin={isAdmin}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
              <button
                onClick={onBack}
                className="p-1.5 sm:p-2 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
              >
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-3xl font-bold flex items-center space-x-2 sm:space-x-3 truncate">
                  <BookOpen className="w-5 h-5 sm:w-8 sm:h-8 flex-shrink-0" />
                  <span className="truncate">{type === 'general' ? t('nav.tutorials') : (language === 'tr' ? 'Takım Eğitimleri' : 'Team Tutorials')}</span>
                </h1>
                <p className="text-blue-100 text-[10px] sm:text-sm mt-0.5 sm:mt-1 truncate opacity-90">
                  {type === 'general'
                    ? (language === 'tr' ? 'FRC topluluğu için içerikler' : 'Content for the FRC community')
                    : (language === 'tr' ? 'Takımınıza özel materyaller' : 'Materials exclusive to your team')}
                </p>
              </div>
            </div>
            {currentUser && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center space-x-1 sm:space-x-2 px-3 py-1.5 sm:px-6 sm:py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-bold text-xs sm:text-base shadow-lg flex-shrink-0"
              >
                <Plus className="w-3 h-3 sm:w-5 sm:h-5" />
                <span className="hidden xs:inline">{t('tutorials.newAdd')}</span>
                <span className="xs:hidden">{t('tutorials.add')}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pending Tutorials (Admin only for general tutorials) */}
        {currentUser && type === 'general' && isAdmin && (
          <div className="mb-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Check className="w-6 h-6 mr-2 text-yellow-600" />
              {t('tutorials.pendingApproval')} ({pendingTutorials.length})
            </h2>
            {pendingTutorials.length === 0 ? (
              <p className="text-gray-600 text-center py-4">
                {t('tutorials.noPending')}
              </p>
            ) : (
              <div className="space-y-3">
                {pendingTutorials.map(tutorial => (
                  <div key={tutorial.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between">
                    <div
                      className="flex-1 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                      onClick={() => setSelectedTutorial(tutorial)}
                    >
                      <h3 className="font-semibold text-gray-900">{tutorial.title}</h3>
                      <p className="text-sm text-gray-600">
                        {t('tutorials.createdBy')}: {tutorial.creator?.username}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleApproveTutorial(tutorial.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        <span>{t('tutorials.approve')}</span>
                      </button>
                      <button
                        onClick={() => handleRejectTutorial(tutorial.id)}
                        className="flex items-center space-x-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span>{t('tutorials.reject')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Info banner for team tutorials */}
        {type === 'team' && (
          <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {t('tutorials.teamTutorials')}
              </h3>
              <p className="text-gray-600">
                {t('tutorials.teamTutorialsDesc')}
              </p>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('common.search')}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value ? parseInt(e.target.value) : null)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{t('tutorials.allCategories')}</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutorials.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">{t('tutorials.noTutorials')}</h3>
              <p className="text-gray-500">{t('tutorials.createFirst')}</p>
            </div>
          ) : (
            filteredTutorials.map(tutorial => {
              const likes = tutorial.likes?.length || 0
              const hasLiked = tutorial.likes?.some(l => l.user_id === currentUser?.id)

              return (
                <div
                  key={tutorial.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer overflow-hidden"
                  onClick={() => setSelectedTutorial(tutorial)}
                >
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {tutorial.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {tutorial.content}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{tutorial.creator?.username}</span>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <ThumbsUp className={`w-4 h-4 ${hasLiked ? 'text-blue-500 fill-current' : ''}`} />
                          <span>{likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{tutorial.comments?.[0]?.count || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* Create Tutorial Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('tutorials.createNew')}</h2>
            <form onSubmit={handleCreateTutorial}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('tutorials.title')} *
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t('tutorials.placeholderTitle')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('tutorials.content')} *
                </label>
                <RichTextEditor
                  value={newContent}
                  onChange={setNewContent}
                  placeholder={t('tutorials.placeholderContent')}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('tutorials.categories')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map(cat => (
                    <label key={cat.id} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories([...selectedCategories, cat.id])
                          } else {
                            setSelectedCategories(selectedCategories.filter(id => id !== cat.id))
                          }
                        }}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className={`border rounded-lg p-4 mb-6 ${type === 'team'
                ? 'bg-green-50 border-green-200'
                : 'bg-blue-50 border-blue-200'
                }`}>
                <p className={`text-sm ${type === 'team' ? 'text-green-800' : 'text-blue-800'
                  }`}>
                  {type === 'team'
                    ? t('tutorials.teamInfo')
                    : t('tutorials.generalInfo')}
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all font-medium disabled:opacity-50"
                >
                  {loading ? t('tutorials.creating') : t('tutorials.create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
