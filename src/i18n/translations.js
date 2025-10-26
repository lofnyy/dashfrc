// Internationalization (i18n) Translations
// Auto-detect language based on user location

export const translations = {
  tr: {
    // AI Assistant
    aiAssistant: {
      title: 'AI Asistanı',
      subtitle: 'FRC robotik uzmanınız',
      placeholder: 'Sorunuzu yazın...',
      send: 'Gönder',
      online: 'Çevrimiçi',
      offline: 'Çevrimdışı',
      connecting: 'Bağlanıyor...',
      typing: 'Yazıyor...',
      error: 'Hata: AI ile bağlantı kurulamadı. Lütfen model sunucusunun çalıştığından emin olun.',
      errorRetry: 'Tekrar Dene',
      welcome: 'Merhaba! Ben DashFRC AI Asistanınızım. FRC robotik, programlama, mekanik ve elektrik konularında size yardımcı olabilirim. Nasıl yardımcı olabilirim? 🤖',
      examples: [
        'FRC robotunda motor kontrolü nasıl yapılır?',
        'Autonomous modda robot nasıl hareket ettirilir?',
        'PID kontrolü nedir ve nasıl kullanılır?',
        'WPILib nedir?'
      ]
    },

    // Navigation
    nav: {
      home: 'Ana Sayfa',
      tutorials: 'Eğitimler',
      teams: 'Takımlar',
      events: 'Etkinlikler',
      resources: 'Kaynaklar',
      profile: 'Profil',
      settings: 'Ayarlar',
      logout: 'Çıkış'
    },

    // Common
    common: {
      loading: 'Yükleniyor...',
      save: 'Kaydet',
      cancel: 'İptal',
      delete: 'Sil',
      edit: 'Düzenle',
      search: 'Ara...',
      filter: 'Filtrele',
      sort: 'Sırala',
      close: 'Kapat',
      back: 'Geri',
      next: 'İleri',
      previous: 'Önceki',
      submit: 'Gönder',
      confirm: 'Onayla',
      yes: 'Evet',
      no: 'Hayır'
    },

    // Errors
    errors: {
      general: 'Bir hata oluştu. Lütfen tekrar deneyin.',
      network: 'Ağ bağlantısı hatası.',
      notFound: 'Sayfa bulunamadı.',
      unauthorized: 'Bu işlem için yetkiniz yok.',
      serverError: 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.'
    }
  },

  en: {
    // AI Assistant
    aiAssistant: {
      title: 'AI Assistant',
      subtitle: 'Your FRC robotics expert',
      placeholder: 'Type your question...',
      send: 'Send',
      online: 'Online',
      offline: 'Offline',
      connecting: 'Connecting...',
      typing: 'Typing...',
      error: 'Error: Could not connect to AI. Please ensure the model server is running.',
      errorRetry: 'Retry',
      welcome: 'Hello! I\'m your DashFRC AI Assistant. I can help you with FRC robotics, programming, mechanics, and electronics. How can I help you? 🤖',
      examples: [
        'How to control motors in FRC robot?',
        'How to move robot in autonomous mode?',
        'What is PID control and how to use it?',
        'What is WPILib?'
      ]
    },

    // Navigation
    nav: {
      home: 'Home',
      tutorials: 'Tutorials',
      teams: 'Teams',
      events: 'Events',
      resources: 'Resources',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout'
    },

    // Common
    common: {
      loading: 'Loading...',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search...',
      filter: 'Filter',
      sort: 'Sort',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      submit: 'Submit',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No'
    },

    // Errors
    errors: {
      general: 'An error occurred. Please try again.',
      network: 'Network connection error.',
      notFound: 'Page not found.',
      unauthorized: 'You are not authorized for this action.',
      serverError: 'Server error. Please try again later.'
    }
  }
}

// Auto-detect user language based on location
export const detectLanguage = async () => {
  try {
    // Try to get user's country from IP
    const response = await fetch('https://ipapi.co/json/')
    const data = await response.json()
    
    // If Turkey, use Turkish, otherwise English
    if (data.country_code === 'TR') {
      return 'tr'
    }
    
    return 'en'
  } catch (error) {
    // Fallback to browser language
    const browserLang = navigator.language.toLowerCase()
    
    if (browserLang.startsWith('tr')) {
      return 'tr'
    }
    
    return 'en'
  }
}

// Get translation
export const t = (lang, key) => {
  const keys = key.split('.')
  let value = translations[lang]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}

export default translations
