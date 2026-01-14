// AI Service with Multiple Model Support

let BASE_AI_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate'
const DEFAULT_MODEL = import.meta.env.VITE_AI_MODEL_NAME || 'llama3.1:latest'
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || ''

// Ensure URL has /api/generate if it's an Ollama provider
if (!BASE_AI_URL.includes('/api/')) {
  BASE_AI_URL = BASE_AI_URL.endsWith('/') ? `${BASE_AI_URL}api/generate` : `${BASE_AI_URL}/api/generate`
}

let AI_API_URL = BASE_AI_URL

// Available AI Models
export const AI_MODELS = {
  'llama3.1:latest': {
    name: 'Llama 3.1 (8B)',
    provider: 'ollama',
    description: 'Meta\'nin güçlü açık kaynak modeli',
    icon: '🦙',
    apiUrl: AI_API_URL,
    temperature: 0.7,
    maxTokens: 2000
  }
}

const isNgrokUrl = AI_API_URL.includes('ngrok')
const isLocalhost = AI_API_URL.includes('localhost') || AI_API_URL.includes('127.0.0.1')

if (isNgrokUrl && !isLocalhost) {
  // Use CORS proxy only for ngrok URLs
  console.log('Using CORS proxy for ngrok:', AI_API_URL)
  AI_API_URL = `https://corsproxy.io/?${encodeURIComponent(AI_API_URL)}`
} else {
  console.log('Target AI API URL:', AI_API_URL)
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
  chat: async (message, conversationHistory = [], selectedModel = DEFAULT_MODEL, userId = null) => {
    try {
      // Import aiTokenAPI dynamically to avoid circular dependency
      const { aiTokenAPI } = await import('./api.js')

      // Check user quota before making request (if userId provided)
      if (userId) {
        const quotaStatus = await aiTokenAPI.checkQuota(userId)

        if (!quotaStatus.has_quota) {
          throw new Error(`Token limitiniz doldu! (${quotaStatus.tokens_used}/${quotaStatus.quota_limit} token kullanıldı)`)
        }

        console.log(`📊 Kalan Token: ${quotaStatus.tokens_remaining}/${quotaStatus.quota_limit}`)
      }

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

      const responseText = data.response || data.text || 'Üzgünüm, bir hata oluştu.'

      // Simple token estimation (approx. 4 chars = 1 token)
      // This is a rough estimate, real APIs return exact 'usage' fields
      const promptTokens = Math.ceil(prompt.length / 4)
      const completionTokens = Math.ceil(responseText.length / 4)
      const totalTokens = promptTokens + completionTokens

      // Log usage stats
      console.log('----------- TOKEN KULLANIM RAPORU -----------')
      console.log(`Model: ${selectedModel}`)
      console.log(`Girdi (Prompt) Token: ~${promptTokens}`)
      console.log(`Çıktı (Completion) Token: ~${completionTokens}`)
      console.log(`Toplam Token: ~${totalTokens}`)
      console.log('-------------------------------------------')

      // Record usage in database (if userId provided)
      if (userId) {
        try {
          await aiTokenAPI.recordUsage(userId, selectedModel, promptTokens, completionTokens, totalTokens)
          console.log('✅ Token kullanımı kaydedildi')

          // Get updated quota
          const updatedQuota = await aiTokenAPI.checkQuota(userId)
          console.log(`📊 Güncel Durum: ${updatedQuota.tokens_used}/${updatedQuota.quota_limit} token kullanıldı`)
        } catch (recordError) {
          console.error('⚠️ Token kullanımı kaydedilemedi:', recordError)
          // Don't throw error, just log it - we still want to return the AI response
        }
      }

      return responseText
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
          model: DEFAULT_MODEL,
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
