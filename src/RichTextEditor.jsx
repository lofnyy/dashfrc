import { useState } from 'react'
import { Bold, Italic, Code, Image as ImageIcon, Video, Link as LinkIcon, List, ListOrdered, Heading1, Heading2, Eye } from 'lucide-react'

export default function RichTextEditor({ value, onChange, placeholder = "İçeriğinizi buraya yazın..." }) {
  const [showPreview, setShowPreview] = useState(false)
  const [cursorPosition, setCursorPosition] = useState(0)

  const insertText = (before, after = '', placeholder = '') => {
    const textarea = document.getElementById('rich-editor')
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end) || placeholder
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newText)
    
    // Set cursor position after insertion
    setTimeout(() => {
      textarea.focus()
      const newPos = start + before.length + selectedText.length
      textarea.setSelectionRange(newPos, newPos)
    }, 0)
  }

  const insertAtCursor = (text) => {
    const textarea = document.getElementById('rich-editor')
    const start = textarea.selectionStart
    const newText = value.substring(0, start) + text + value.substring(start)
    onChange(newText)
    
    setTimeout(() => {
      textarea.focus()
      const newPos = start + text.length
      textarea.setSelectionRange(newPos, newPos)
    }, 0)
  }

  const handleBold = () => insertText('**', '**', 'kalın metin')
  const handleItalic = () => insertText('*', '*', 'italik metin')
  const handleCode = () => insertText('`', '`', 'kod')
  const handleCodeBlock = () => insertText('\n```\n', '\n```\n', 'kod bloğu')
  const handleHeading1 = () => insertText('\n# ', '', 'Başlık 1')
  const handleHeading2 = () => insertText('\n## ', '', 'Başlık 2')
  const handleList = () => insertText('\n- ', '', 'Liste öğesi')
  const handleOrderedList = () => insertText('\n1. ', '', 'Numaralı liste')
  
  const handleImage = () => {
    const url = prompt('Resim URL\'sini girin:')
    if (url) {
      const alt = prompt('Resim açıklaması (opsiyonel):') || 'resim'
      insertAtCursor(`\n![${alt}](${url})\n`)
    }
  }
  
  const handleVideo = () => {
    const url = prompt('YouTube video URL\'sini girin:')
    if (url) {
      // Extract YouTube video ID
      let videoId = ''
      if (url.includes('youtube.com/watch?v=')) {
        videoId = url.split('v=')[1]?.split('&')[0]
      } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0]
      }
      
      if (videoId) {
        insertAtCursor(`\n[video:${videoId}]\n`)
      } else {
        alert('Geçerli bir YouTube URL\'si girin')
      }
    }
  }
  
  const handleLink = () => {
    const url = prompt('Link URL\'sini girin:')
    if (url) {
      const text = prompt('Link metni:') || url
      insertText('[', `](${url})`, text)
    }
  }

  // Render markdown preview
  const renderPreview = () => {
    let html = value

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
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="bg-gray-100 border-b border-gray-300 p-2 flex flex-wrap gap-1">
        <button
          type="button"
          onClick={handleBold}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Kalın (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleItalic}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="İtalik (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleCode}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Kod"
        >
          <Code className="w-4 h-4" />
        </button>
        
        <div className="w-px bg-gray-300 mx-1"></div>
        
        <button
          type="button"
          onClick={handleHeading1}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Başlık 1"
        >
          <Heading1 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleHeading2}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Başlık 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        
        <div className="w-px bg-gray-300 mx-1"></div>
        
        <button
          type="button"
          onClick={handleList}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Liste"
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleOrderedList}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Numaralı Liste"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        
        <div className="w-px bg-gray-300 mx-1"></div>
        
        <button
          type="button"
          onClick={handleImage}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Resim Ekle"
        >
          <ImageIcon className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleVideo}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="YouTube Video Ekle"
        >
          <Video className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleLink}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Link Ekle"
        >
          <LinkIcon className="w-4 h-4" />
        </button>
        
        <div className="flex-1"></div>
        
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className={`p-2 rounded transition-colors ${showPreview ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
          title="Önizleme"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Editor / Preview */}
      {showPreview ? (
        <div 
          className="p-4 min-h-[400px] max-h-[600px] overflow-y-auto prose max-w-none"
          dangerouslySetInnerHTML={{ __html: renderPreview() }}
        />
      ) : (
        <textarea
          id="rich-editor"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 min-h-[400px] max-h-[600px] resize-none focus:outline-none font-mono text-sm"
          onSelect={(e) => setCursorPosition(e.target.selectionStart)}
        />
      )}

      {/* Help Text */}
      <div className="bg-gray-50 border-t border-gray-300 p-2 text-xs text-gray-600">
        <strong>İpuçları:</strong> **kalın**, *italik*, `kod`, # Başlık, - Liste, ![alt](url) Resim, [video:youtube-id] Video
      </div>
    </div>
  )
}
