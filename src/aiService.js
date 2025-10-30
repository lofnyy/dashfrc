// AI Service with Multiple Model Support

// Available AI Models
export const AI_MODELS = {
  // Ollama Models (Local/Cloudflare)
  'llama3.1:latest': {
    name: 'Llama 3.1 (8B)',
    provider: 'ollama',
    description: 'Meta\'nin güçlü açık kaynak modeli',
    icon: '🦙',
    apiUrl: import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate',
    temperature: 0.7,
    maxTokens: 2000
  },
  'llama3.2:latest': {
    name: 'Llama 3.2 (3B)',
    provider: 'ollama',
    description: 'Daha hızlı ve hafif model',
    icon: '🦙',
    apiUrl: import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate',
    temperature: 0.7,
    maxTokens: 2000
  },
  'mistral:latest': {
    name: 'Mistral (7B)',
    provider: 'ollama',
    description: 'Hızlı ve verimli Fransız modeli',
    icon: '🌪️',
    apiUrl: import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate',
    temperature: 0.7,
    maxTokens: 2000
  },
  'codellama:7b': {
    name: 'Code Llama 7B',
    provider: 'ollama',
    description: 'Kod yazma ve debugging konusunda uzman',
    icon: '💻',
    apiUrl: import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate',
    temperature: 0.3,
    maxTokens: 4000
  },
  'gemma2:latest': {
    name: 'Gemma 2 (9B)',
    provider: 'ollama',
    description: 'Google\'ın açık kaynak modeli',
    icon: '💎',
    apiUrl: import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate',
    temperature: 0.7,
    maxTokens: 2000
  }
}

let AI_API_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate'
const DEFAULT_MODEL = import.meta.env.VITE_AI_MODEL_NAME || 'llama3.1:latest'
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || '' // Optional: for secured endpoints

// Cloudflare Tunnel already supports CORS, no proxy needed
// Check if using ngrok, cloudflare or similar tunnel
const isTunnelUrl = AI_API_URL.includes('ngrok') || 
                    AI_API_URL.includes('tunnel') || 
                    AI_API_URL.includes('trycloudflare') ||
                    AI_API_URL.includes('cloudflare')
const isLocalhost = AI_API_URL.includes('localhost') || AI_API_URL.includes('127.0.0.1')

if (isTunnelUrl && !isLocalhost) {
  // Use CORS proxy for tunnel URLs
  console.log('Using CORS proxy for tunnel:', AI_API_URL)
  AI_API_URL = `https://corsproxy.io/?${encodeURIComponent(AI_API_URL)}`
} else {
  console.log('Direct connection to:', AI_API_URL)
}

export const aiService = {
  // Get available models from Ollama
  getAvailableModels: async () => {
    try {
      const response = await fetch(AI_API_URL.replace('/api/generate', '/api/tags'), {
        method: 'GET',
      })
      
      if (!response.ok) {
        console.error('Failed to fetch models')
        return Object.keys(AI_MODELS) // Return all models as fallback
      }

      const data = await response.json()
      const availableModelNames = data.models?.map(m => m.name) || []
      
      // Filter AI_MODELS to only include available ones
      const available = Object.keys(AI_MODELS).filter(modelId => 
        availableModelNames.some(name => name.includes(modelId.split(':')[0]))
      )
      
      console.log('Available models:', available)
      return available.length > 0 ? available : Object.keys(AI_MODELS)
    } catch (error) {
      console.error('Error fetching models:', error)
      return Object.keys(AI_MODELS) // Return all models as fallback
    }
  },

  // Send message to AI with selected model
  chat: async (message, conversationHistory = [], selectedModel = DEFAULT_MODEL) => {
    try {
      // Get model config
      const modelConfig = AI_MODELS[selectedModel] || AI_MODELS[DEFAULT_MODEL]
      
      // Format conversation history for context
      const context = conversationHistory
        .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n')

      const prompt = context 
        ? `${context}\nUser: ${message}\nAssistant:`
        : `User: ${message}\nAssistant:`

      const headers = {
        'Content-Type': 'application/json',
      }
      
      // Add API key if provided (for secured cloud endpoints)
      if (AI_API_KEY) {
        headers['Authorization'] = `Bearer ${AI_API_KEY}`
      }

      console.log('Sending request to:', modelConfig.apiUrl)
      console.log('Model:', selectedModel, '-', modelConfig.name)

      const response = await fetch(modelConfig.apiUrl, {
        method: 'POST',
        headers: headers,
        mode: 'cors', // Explicitly set CORS mode
        body: JSON.stringify({
          model: selectedModel,
          prompt: prompt,
          stream: false,
          options: {
            temperature: modelConfig.temperature,
            top_p: 0.9,
            max_tokens: modelConfig.maxTokens,
          }
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('AI API Error Response:', response.status, errorText)
        throw new Error(`AI API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('AI Response:', data)
      return data.response || data.text || 'Üzgünüm, bir hata oluştu.'
    } catch (error) {
      console.error('AI Service Error:', error)
      console.error('Error details:', error.message)
      throw new Error('AI ile bağlantı kurulamadı. Lütfen model sunucusunun çalıştığından emin olun.')
    }
  },

  // Stream response (for real-time typing effect)
  chatStream: async (message, conversationHistory = [], onChunk) => {
    try {
      const context = conversationHistory
        .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n')

      const prompt = context 
        ? `${context}\nUser: ${message}\nAssistant:`
        : `User: ${message}\nAssistant:`

      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: AI_MODEL_NAME,
          prompt: prompt,
          stream: true,
          options: {
            temperature: 0.7,
            top_p: 0.9,
            max_tokens: 2000,
          }
        })
      })

      if (!response.ok) {
        throw new Error(`AI API error: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let fullResponse = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n').filter(line => line.trim())

        for (const line of lines) {
          try {
            const json = JSON.parse(line)
            if (json.response) {
              fullResponse += json.response
              onChunk(json.response)
            }
          } catch (e) {
            // Skip invalid JSON
          }
        }
      }

      return fullResponse
    } catch (error) {
      console.error('AI Stream Error:', error)
      throw new Error('AI ile bağlantı kurulamadı.')
    }
  },

  // Check if AI service is available
  checkHealth: async () => {
    try {
      const response = await fetch(AI_API_URL.replace('/api/generate', '/api/tags'), {
        method: 'GET',
      })
      return response.ok
    } catch (error) {
      return false
    }
  }
}
