import { useState, useEffect } from 'react'
import { ArrowLeft, ThumbsUp, MessageCircle, Trash2, Image as ImageIcon, X, Send, Edit, Check, Flag } from 'lucide-react'
import { tutorialAPI } from './api'
import RichTextEditor from './RichTextEditor'

export default function TutorialDetailPage({ tutorial, currentUser, onBack, onDelete, onApprove, onReject, isAdmin }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [likes, setLikes] = useState(tutorial.likes || [])
  const [loading, setLoading] = useState(false)
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [imageCaption, setImageCaption] = useState('')
  const [images, setImages] = useState([])
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState(tutorial.content)
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportReason, setReportReason] = useState('')
  const [reportDetails, setReportDetails] = useState('')
  const [isReporting, setIsReporting] = useState(false)

  useEffect(() => {
    loadComments()
  }, [tutorial.id])

  const loadComments = async () => {
    try {
      const data = await tutorialAPI.getComments(tutorial.id)
      setComments(data)
    } catch (error) {
      console.error('Yorumlar yüklenirken hata:', error)
    }
  }

  const handleLike = async () => {
    try {
      await tutorialAPI.like(tutorial.id, currentUser.id)
      const hasLiked = likes.some(l => l.user_id === currentUser.id)

      if (hasLiked) {
        setLikes(likes.filter(l => l.user_id !== currentUser.id))
      } else {
        setLikes([...likes, { user_id: currentUser.id }])
      }
    } catch (error) {
      alert(error.message)
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return
    setLoading(true)

    try {
      const comment = await tutorialAPI.addComment(tutorial.id, currentUser.id, newComment.trim())
      setComments([...comments, comment])
      setNewComment('')
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Bu eğitimi silmek istediğinizden emin misiniz?')) return

    try {
      await tutorialAPI.delete(tutorial.id, currentUser.id)
      alert('Eğitim silindi!')
      onDelete()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleSaveEdit = async () => {
    setLoading(true)
    try {
      await tutorialAPI.updateContent(tutorial.id, editedContent, currentUser.id)
      tutorial.content = editedContent
      setIsEditing(false)
      alert('Eğitim güncellendi!')
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleReport = async (e) => {
    e.preventDefault()
    if (!reportReason) return
    setIsReporting(true)
    try {
      await tutorialAPI.report(tutorial.id, currentUser.id, reportReason, reportDetails)
      alert('Raporunuz iletildi. Teşekkür ederiz.')
      setShowReportModal(false)
      setReportReason('')
      setReportDetails('')
    } catch (error) {
      alert(error.message)
    } finally {
      setIsReporting(false)
    }
  }

  const isPending = tutorial.status === 'pending'
  const hasLiked = likes.some(l => l.user_id === currentUser?.id)
  const isOwner = tutorial.created_by === currentUser?.id

  // Render markdown content
  const renderContent = () => {
    let html = tutorial.content

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-gray-900 mt-6 mb-3">$1</h3>')
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 mt-6 mb-4">$1</h2>')
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 mt-6 mb-4">$1</h1>')

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')

    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')

    // Code blocks
    html = html.replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto my-4"><code>$1</code></pre>')

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-red-600 px-2 py-1 rounded text-sm font-mono">$1</code>')

    // Images
    html = html.replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="w-full rounded-lg shadow-md my-4" />')

    // Videos (YouTube)
    html = html.replace(/\[video:(.*?)\]/g, '<div class="relative w-full my-4" style="padding-bottom: 56.25%;"><iframe class="absolute top-0 left-0 w-full h-full rounded-lg" src="https://www.youtube.com/embed/$1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>')

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>')

    // Lists
    html = html.replace(/^\- (.*$)/gim, '<li class="ml-4">$1</li>')
    html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-4">$1</li>')
    html = html.replace(/(<li.*<\/li>)/s, '<ul class="list-disc list-inside my-2">$1</ul>')

    // Paragraphs
    html = html.split('\n\n').map(para => {
      if (para.trim() && !para.startsWith('<')) {
        return `<p class="text-gray-700 leading-relaxed mb-4">${para}</p>`
      }
      return para
    }).join('\n')

    return html
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <button
                onClick={onBack}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              <div className="flex items-center space-x-2">
                {/* Show Approve/Reject buttons for Admin if pending */}
                {isPending && isAdmin && (
                  <>
                    <button
                      onClick={onApprove}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors shadow-lg"
                    >
                      <Check className="w-4 h-4" />
                      <span>Onayla</span>
                    </button>
                    <button
                      onClick={onReject}
                      className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors shadow-lg"
                    >
                      <X className="w-4 h-4" />
                      <span>Reddet</span>
                    </button>
                  </>
                )}

                {/* Owner and Admin can delete */}
                {(isOwner || isAdmin) && !isPending && (
                  <div className="flex items-center space-x-2">
                    {isOwner && (
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        <span>{isEditing ? 'İptal' : 'Düzenle'}</span>
                      </button>
                    )}
                    <button
                      onClick={handleDelete}
                      className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Sil</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tutorial Content */}
          <article className="bg-white rounded-xl shadow-md p-8 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{tutorial.title}</h1>

            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Oluşturan: <span className="font-semibold">{tutorial.creator?.username}</span></span>
                <span>•</span>
                <span>{new Date(tutorial.created_at).toLocaleDateString('tr-TR')}</span>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  disabled={!currentUser}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${hasLiked
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  <ThumbsUp className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
                  <span className="font-medium">{likes.length}</span>
                </button>

                {currentUser && !isOwner && (
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Bildir"
                  >
                    <Flag className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Content */}
            {isEditing ? (
              <div className="mb-6">
                <RichTextEditor
                  value={editedContent}
                  onChange={setEditedContent}
                />
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={handleSaveEdit}
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:opacity-50"
                  >
                    {loading ? 'Kaydediliyor...' : 'Kaydet'}
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEditedContent(tutorial.content)
                    }}
                    className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                  >
                    İptal
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: renderContent() }}
              />
            )}

          </article>

          {/* Comments Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <MessageCircle className="w-6 h-6 mr-2 text-blue-500" />
              Yorumlar ({comments.length})
            </h2>

            {/* Add Comment Form */}
            {currentUser && !isPending && (
              <form onSubmit={handleAddComment} className="mb-6">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Yorumunuzu yazın..."
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none mb-2"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Yorum Yap</span>
                </button>
              </form>
            )}

            {/* Comments List */}
            <div className="space-y-4">
              {isPending ? (
                <p className="text-gray-500 text-center py-4 italic">Eğitim henüz onaylanmadığı için yorum yapılamaz.</p>
              ) : comments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Henüz yorum yok. İlk yorumu sen yap!</p>
              ) : (
                comments.map(comment => (
                  <div key={comment.id} className="flex space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {comment.user?.username?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900">{comment.user?.username}</span>
                        <span className="text-xs text-gray-500">
                          {new Date(comment.created_at).toLocaleDateString('tr-TR')}
                        </span>
                      </div>
                      <p className="text-gray-700">{comment.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-red-500 pl-3">Eğitimi Bildir</h2>
              <button onClick={() => setShowReportModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleReport}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Neden? *</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                  required
                >
                  <option value="">Seçiniz...</option>
                  <option value="Yanlış İçerik">Yanlış/Hatalı Bilgi</option>
                  <option value="Spam">Spam/Reklam</option>
                  <option value="Uygunsuz Dil">Uygunsuz Dil/Hakaret</option>
                  <option value="Telif Hakkı">Telif Hakkı İhlali</option>
                  <option value="Diğer">Diğer</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Detaylar (Opsiyonel)</label>
                <textarea
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none resize-none"
                  placeholder="Lütfen daha fazla bilgi verin..."
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={isReporting}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium disabled:opacity-50"
                >
                  {isReporting ? 'Gönderiliyor...' : 'Bildiriyi Gönder'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
