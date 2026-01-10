import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Send, Bot, User, Loader, AlertCircle, Sparkles, MessageSquare, Trash2, Plus, Clock, ChevronDown } from 'lucide-react'
import { aiService, AI_MODELS } from './aiService'
import { detectLanguage, t } from './i18n/translations'
import { aiConversationAPI } from './api'

export default function AIAssistantPage({ currentUser, onBack }) {
  const [lang, setLang] = useState('en')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isHealthy, setIsHealthy] = useState(true)
  const [conversations, setConversations] = useState([])
  const [currentConversation, setCurrentConversation] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedModel, setSelectedModel] = useState('llama3.1:latest')
  const [showModelSelector, setShowModelSelector] = useState(false)
  const [availableModels, setAvailableModels] = useState([])
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Auto-detect language on mount
    detectLanguage().then(detectedLang => {
      setLang(detectedLang)
      // Set welcome message in detected language
      setMessages([
        {
          role: 'assistant',
          content: t(detectedLang, 'aiAssistant.welcome'),
          timestamp: new Date()
        }
      ])
    })

    // Load saved model preference
    const savedModel = localStorage.getItem('selectedAIModel')
    if (savedModel && AI_MODELS[savedModel]) {
      setSelectedModel(savedModel)
    }

    // Load conversation history
    if (currentUser) {
      loadConversations()
    }
  }, [currentUser])

  // Save model preference
  useEffect(() => {
    localStorage.setItem('selectedAIModel', selectedModel)
  }, [selectedModel])

  useEffect(() => {
    // Check AI service health on mount
    checkHealth()
    // Load available models
    loadAvailableModels()
  }, [])

  const loadAvailableModels = async () => {
    try {
      const models = await aiService.getAvailableModels()
      setAvailableModels(models)
      console.log('Loaded available models:', models)
    } catch (error) {
      console.error('Failed to load models:', error)
      setAvailableModels(Object.keys(AI_MODELS))
    }
  }

  const loadConversations = async () => {
    try {
      const convs = await aiConversationAPI.getAll(currentUser.id)
      setConversations(convs)
    } catch (error) {
      console.error('Konuşmalar yüklenemedi:', error)
    }
  }

  const startNewConversation = async () => {
    try {
      const title = `Konuşma ${new Date().toLocaleDateString('tr-TR')}`
      const newConv = await aiConversationAPI.create(currentUser.id, title)
      setCurrentConversation(newConv)
      setConversations([newConv, ...conversations])
      setMessages([
        {
          role: 'assistant',
          content: t(lang, 'aiAssistant.welcome'),
          timestamp: new Date()
        }
      ])
    } catch (error) {
      alert('Yeni konuşma başlatılamadı: ' + error.message)
    }
  }

  const loadConversation = async (conversation) => {
    try {
      const msgs = await aiConversationAPI.getMessages(conversation.id)
      setCurrentConversation(conversation)
      setMessages(msgs.map(m => ({
        role: m.role,
        content: m.content,
        timestamp: new Date(m.created_at)
      })))
      setShowHistory(false)
    } catch (error) {
      alert('Konuşma yüklenemedi: ' + error.message)
    }
  }

  const deleteConversation = async (conversationId) => {
    if (!confirm('Bu konuşmayı silmek istediğinize emin misiniz?')) return

    try {
      await aiConversationAPI.delete(conversationId)
      setConversations(conversations.filter(c => c.id !== conversationId))
      if (currentConversation?.id === conversationId) {
        setCurrentConversation(null)
        setMessages([
          {
            role: 'assistant',
            content: t(lang, 'aiAssistant.welcome'),
            timestamp: new Date()
          }
        ])
      }
    } catch (error) {
      alert('Konuşma silinemedi: ' + error.message)
    }
  }

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const checkHealth = async () => {
    const healthy = await aiService.checkHealth()
    setIsHealthy(healthy)
  }

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Create conversation if not exists
      let convId = currentConversation?.id
      if (!convId) {
        const title = userMessage.content.substring(0, 50) + (userMessage.content.length > 50 ? '...' : '')
        const newConv = await aiConversationAPI.create(currentUser.id, title)
        setCurrentConversation(newConv)
        setConversations([newConv, ...conversations])
        convId = newConv.id
      }

      // Save user message
      await aiConversationAPI.addMessage(convId, 'user', userMessage.content)

      // Get conversation history (last 10 messages for context)
      const history = messages.slice(-10)

      const response = await aiService.chat(userMessage.content, history, selectedModel, currentUser?.id)


      const aiMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }

      // Save AI message
      await aiConversationAPI.addMessage(convId, 'assistant', response)

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: `❌ ${t(lang, 'aiAssistant.error')}`,
        timestamp: new Date(),
        isError: true
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
              <button
                onClick={onBack}
                className="p-1.5 sm:p-2 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
                title={t(lang, 'common.back')}
              >
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                <div className="p-1.5 sm:p-3 bg-white/20 rounded-lg sm:rounded-xl flex-shrink-0">
                  <Bot className="w-5 h-5 sm:w-8 sm:h-8" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-base sm:text-2xl font-bold flex items-center gap-1 sm:gap-2 truncate">
                    <span className="truncate">{t(lang, 'aiAssistant.title')}</span>
                    <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-yellow-300 flex-shrink-0" />
                  </h1>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Model Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowModelSelector(!showModelSelector)}
                  className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
                  title="Model Seç"
                >
                  <span className="text-2xl">{AI_MODELS[selectedModel]?.icon}</span>
                  <span className="hidden lg:inline font-medium">{AI_MODELS[selectedModel]?.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showModelSelector && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl z-50 overflow-hidden">
                    <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
                      <h3 className="font-bold">AI Model Seç</h3>
                      <p className="text-xs text-purple-100">
                        {availableModels.length > 0
                          ? `${availableModels.length} model mevcut`
                          : 'Modeller yükleniyor...'}
                      </p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {availableModels.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                          <Loader className="w-8 h-8 animate-spin mx-auto mb-2" />
                          <p>Modeller yükleniyor...</p>
                        </div>
                      ) : (
                        availableModels.map(modelId => {
                          const model = AI_MODELS[modelId]
                          if (!model) return null
                          return (
                            <button
                              key={modelId}
                              onClick={() => {
                                setSelectedModel(modelId)
                                setShowModelSelector(false)
                              }}
                              className={`w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 ${selectedModel === modelId ? 'bg-purple-50' : ''
                                }`}
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-3xl">{model.icon}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between">
                                    <h4 className="font-semibold text-gray-900">{model.name}</h4>
                                    {selectedModel === modelId && (
                                      <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full">Seçili</span>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600 mt-1">{model.description}</p>
                                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                                    <span className="px-2 py-0.5 bg-gray-100 rounded">Temp: {model.temperature}</span>
                                    <span className="px-2 py-0.5 bg-gray-100 rounded">Max: {model.maxTokens}</span>
                                  </div>
                                </div>
                              </div>
                            </button>
                          )
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
                title="Konuşma Geçmişi"
              >
                <MessageSquare className="w-5 h-5" />
                <span className="hidden sm:inline">Geçmiş</span>
                {conversations.length > 0 && (
                  <span className="px-2 py-0.5 bg-white bg-opacity-30 rounded-full text-xs font-bold">
                    {conversations.length}
                  </span>
                )}
              </button>
              <button
                onClick={startNewConversation}
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
                title="Yeni Konuşma"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Yeni</span>
              </button>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isHealthy ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
                <span className="text-sm hidden md:inline">{isHealthy ? t(lang, 'aiAssistant.online') : t(lang, 'aiAssistant.offline')}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
          {/* Messages */}
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {!isHealthy && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-800 font-medium">{t(lang, 'aiAssistant.offline')}</p>
                    <p className="text-xs text-red-600 mt-1">
                      {t(lang, 'aiAssistant.error')}
                    </p>
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-3xl ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                    {/* Avatar */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${message.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                      : message.isError
                        ? 'bg-red-500'
                        : 'bg-gradient-to-br from-purple-500 to-indigo-600'
                      }`}>
                      {message.role === 'user' ? (
                        <User className="w-5 h-5 text-white" />
                      ) : (
                        <Bot className="w-5 h-5 text-white" />
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div className={`rounded-2xl px-4 py-3 ${message.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                      : message.isError
                        ? 'bg-red-50 border border-red-200 text-red-900'
                        : 'bg-gray-100 text-gray-900'
                      }`}>
                      <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                      <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                        {message.timestamp.toLocaleTimeString('tr-TR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-3 max-w-3xl">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                      <div className="flex items-center space-x-2">
                        <Loader className="w-4 h-4 animate-spin text-purple-600" />
                        <span className="text-sm text-gray-600">{t(lang, 'aiAssistant.typing')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex items-end space-x-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={t(lang, 'aiAssistant.placeholder')}
                  rows="1"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                  disabled={loading || !isHealthy}
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim() || !isHealthy}
                  className="p-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                AI asistanı FRC robotik konularında size yardımcı olmak için eğitilmiştir.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conversation History Sidebar */}
      {showHistory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" onClick={() => setShowHistory(false)}>
          <div
            className="bg-white w-full max-w-md h-full shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <MessageSquare className="w-6 h-6" />
                  Konuşma Geçmişi
                </h2>
                <button
                  onClick={() => setShowHistory(false)}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-blue-100 mt-2">
                {conversations.length} konuşma
              </p>
            </div>

            <div className="p-4 space-y-3">
              {conversations.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Henüz konuşma yok</p>
                  <p className="text-sm text-gray-400 mt-2">AI ile sohbet etmeye başlayın!</p>
                </div>
              ) : (
                conversations.map(conv => (
                  <div
                    key={conv.id}
                    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${currentConversation?.id === conv.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="flex-1 min-w-0"
                        onClick={() => loadConversation(conv)}
                      >
                        <h3 className="font-semibold text-gray-900 truncate">
                          {conv.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>
                            {new Date(conv.updated_at).toLocaleDateString('tr-TR', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteConversation(conv.id)
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
