// AI Service for Fine-tuned Llama Model

let AI_API_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:11434/api/generate'
const AI_MODEL_NAME = import.meta.env.VITE_AI_MODEL_NAME || 'llama3.1:latest'
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || '' // Optional: for secured endpoints

// Use CORS proxy in production if needed
const isProduction = import.meta.env.PROD
const isNgrokUrl = AI_API_URL.includes('ngrok')

if (isProduction && isNgrokUrl) {
  // Use CORS proxy for ngrok URLs in production
  AI_API_URL = `https://corsproxy.io/?${encodeURIComponent(AI_API_URL)}`
}

export const aiService = {
  // Send message to AI
  chat: async (message, conversationHistory = []) => {
    try {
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

      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({
          model: AI_MODEL_NAME,
          prompt: prompt,
          stream: false,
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

      const data = await response.json()
      return data.response || data.text || 'Üzgünüm, bir hata oluştu.'
    } catch (error) {
      console.error('AI Service Error:', error)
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
