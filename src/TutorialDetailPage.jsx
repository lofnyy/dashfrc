import { useState, useEffect } from 'react'
import { ArrowLeft, ThumbsUp, MessageCircle, Trash2, Image as ImageIcon, X, Send } from 'lucide-react'
import { tutorialAPI } from './api'

export default function TutorialDetailPage({ tutorial, currentUser, onBack, onDelete }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [likes, setLikes] = useState(tutorial.likes || [])
  const [loading, setLoading] = useState(false)
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [imageCaption, setImageCaption] = useState('')
  const [images, setImages] = useState([])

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

  const handleAddImage = () => {
    if (!imageUrl.trim()) return
    
    // Basit URL validation
    try {
      new URL(imageUrl)
      setImages([...images, { url: imageUrl, caption: imageCaption }])
      setImageUrl('')
      setImageCaption('')
      setShowImageUpload(false)
    } catch {
      alert('Geçerli bir URL girin')
    }
  }

  const hasLiked = likes.some(l => l.user_id === currentUser?.id)
  const isOwner = tutorial.created_by === currentUser?.id

  // Content'i paragraf ve resimlerle render et
  const renderContent = () => {
    const paragraphs = tutorial.content.split('\n\n')
    const elements = []

    paragraphs.forEach((para, index) => {
      if (para.trim()) {
        elements.push(
          <p key={`p-${index}`} className="text-gray-700 leading-relaxed mb-4">
            {para}
          </p>
        )
      }
    })

    // Resimleri içeriğe ekle
    images.forEach((img, index) => {
      elements.splice(index * 2 + 1, 0, (
        <div key={`img-${index}`} className="my-6">
          <img 
            src={img.url} 
            alt={img.caption || 'Tutorial image'} 
            className="w-full rounded-lg shadow-md"
            onError={(e) => e.target.style.display = 'none'}
          />
          {img.caption && (
            <p className="text-sm text-gray-600 text-center mt-2 italic">{img.caption}</p>
          )}
        </div>
      ))
    })

    return elements
  }

  return (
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
            {isOwner && (
              <button
                onClick={handleDelete}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Sil</span>
              </button>
            )}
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
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  hasLiked
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <ThumbsUp className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{likes.length}</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="prose max-w-none">
            {renderContent()}
          </div>

          {/* Add Image Button (Owner only) */}
          {isOwner && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowImageUpload(!showImageUpload)}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <ImageIcon className="w-5 h-5" />
                <span>Fotoğraf Ekle</span>
              </button>

              {showImageUpload && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Fotoğraf URL'si (https://...)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    value={imageCaption}
                    onChange={(e) => setImageCaption(e.target.value)}
                    placeholder="Açıklama (opsiyonel)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={handleAddImage}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Ekle
                    </button>
                    <button
                      onClick={() => setShowImageUpload(false)}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      İptal
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    💡 İpucu: Imgur, ImgBB gibi ücretsiz resim hosting servisleri kullanabilirsiniz
                  </p>
                </div>
              )}
            </div>
          )}
        </article>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <MessageCircle className="w-6 h-6 mr-2 text-blue-500" />
            Yorumlar ({comments.length})
          </h2>

          {/* Add Comment Form */}
          {currentUser && (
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
            {comments.length === 0 ? (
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
  )
}
