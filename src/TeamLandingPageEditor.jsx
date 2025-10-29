import { useState, useEffect } from 'react'
import { Save, Eye, Code, Palette, Zap, X, Check, AlertCircle } from 'lucide-react'
import { teamLandingPageAPI } from './api'

export default function TeamLandingPageEditor({ team, onBack }) {
  const [html, setHtml] = useState('')
  const [css, setCss] = useState('')
  const [js, setJs] = useState('')
  const [isActive, setIsActive] = useState(false)
  const [activeTab, setActiveTab] = useState('html')
  const [showPreview, setShowPreview] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadLandingPage()
  }, [team.id])

  const loadLandingPage = async () => {
    try {
      const data = await teamLandingPageAPI.get(team.id)
      if (data) {
        setHtml(data.html_content || '')
        setCss(data.css_content || '')
        setJs(data.js_content || '')
        setIsActive(data.is_active || false)
      }
    } catch (error) {
      console.error('Landing page yüklenemedi:', error)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await teamLandingPageAPI.upsert(team.id, {
        html,
        css,
        js,
        isActive
      })
      setMessage('✅ Kaydedildi!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleToggleActive = async () => {
    try {
      const newStatus = !isActive
      await teamLandingPageAPI.toggleActive(team.id, newStatus)
      setIsActive(newStatus)
      setMessage(newStatus ? '✅ Aktif edildi!' : '⚠️ Devre dışı bırakıldı')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('❌ Hata: ' + error.message)
    }
  }

  const getPreviewContent = () => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { margin: 0; padding: 20px; font-family: system-ui, -apple-system, sans-serif; }
            ${css}
          </style>
        </head>
        <body>
          ${html}
          <script>
            ${js}
          </script>
        </body>
      </html>
    `
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold">Karşılama Sayfası Editörü</h1>
                <p className="text-sm text-purple-100">{team.name} - #{team.number}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {message && (
                <span className="px-4 py-2 bg-white bg-opacity-20 rounded-lg text-sm font-medium">
                  {message}
                </span>
              )}
              
              <button
                onClick={handleToggleActive}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-green-500 hover:bg-green-600'
                    : 'bg-gray-500 hover:bg-gray-600'
                }`}
              >
                {isActive ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                <span>{isActive ? 'Aktif' : 'Pasif'}</span>
              </button>
              
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center space-x-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                <Eye className="w-5 h-5" />
                <span>Önizleme</span>
              </button>
              
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center space-x-2 px-6 py-2 bg-white text-purple-600 hover:bg-gray-100 rounded-lg transition-colors font-medium disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                <span>{saving ? 'Kaydediliyor...' : 'Kaydet'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Editor */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Code Editor */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('html')}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 font-medium transition-colors ${
                  activeTab === 'html'
                    ? 'bg-orange-50 text-orange-600 border-b-2 border-orange-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Code className="w-5 h-5" />
                <span>HTML</span>
              </button>
              <button
                onClick={() => setActiveTab('css')}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 font-medium transition-colors ${
                  activeTab === 'css'
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Palette className="w-5 h-5" />
                <span>CSS</span>
              </button>
              <button
                onClick={() => setActiveTab('js')}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 font-medium transition-colors ${
                  activeTab === 'js'
                    ? 'bg-yellow-50 text-yellow-600 border-b-2 border-yellow-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Zap className="w-5 h-5" />
                <span>JavaScript</span>
              </button>
            </div>

            {/* Code Area */}
            <div className="p-4">
              {activeTab === 'html' && (
                <textarea
                  value={html}
                  onChange={(e) => setHtml(e.target.value)}
                  placeholder="HTML kodunuzu buraya yazın..."
                  className="w-full h-[600px] p-4 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  spellCheck="false"
                />
              )}
              {activeTab === 'css' && (
                <textarea
                  value={css}
                  onChange={(e) => setCss(e.target.value)}
                  placeholder="CSS kodunuzu buraya yazın..."
                  className="w-full h-[600px] p-4 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  spellCheck="false"
                />
              )}
              {activeTab === 'js' && (
                <textarea
                  value={js}
                  onChange={(e) => setJs(e.target.value)}
                  placeholder="JavaScript kodunuzu buraya yazın..."
                  className="w-full h-[600px] p-4 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                  spellCheck="false"
                />
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4">
              <h3 className="font-bold flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                Canlı Önizleme
              </h3>
            </div>
            <div className="p-4">
              <iframe
                srcDoc={getPreviewContent()}
                className="w-full h-[600px] border border-gray-300 rounded-lg"
                title="Preview"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-white rounded-xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Kullanım İpuçları</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="font-bold text-orange-900 mb-2">HTML</h4>
              <p className="text-sm text-orange-700">
                Sayfanızın yapısını oluşturun. Başlıklar, paragraflar, butonlar ekleyin.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-bold text-blue-900 mb-2">CSS</h4>
              <p className="text-sm text-blue-700">
                Sayfanızı stilize edin. Renkler, fontlar, animasyonlar ekleyin.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-bold text-yellow-900 mb-2">JavaScript</h4>
              <p className="text-sm text-yellow-700">
                İnteraktif özellikler ekleyin. Buton tıklamaları, animasyonlar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
