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
      ],
      selectModel: 'AI Model Seç',
      modelsAvailable: '{{count}} model mevcut',
      loadingModels: 'Modeller yükleniyor...',
      conversationHistory: 'Konuşma Geçmişi',
      history: 'Geçmiş'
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
      logout: 'Çıkış',
      ai: 'AI Asistan',
      games: 'Oyunlar'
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
      backToMenu: 'Menüye Dön',
      next: 'İleri',
      previous: 'Önceki',
      submit: 'Gönder',
      confirm: 'Onayla',
      yes: 'Evet',
      no: 'Hayır',
      saving: 'Kaydediliyor...',
      comingSoon: 'Çok Yakında!',
      selected: 'Seçili'
    },

    // Errors
    errors: {
      general: 'Bir hata oluştu. Lütfen tekrar deneyin.',
      network: 'Ağ bağlantısı hatası.',
      notFound: 'Sayfa bulunamadı.',
      unauthorized: 'Bu işlem için yetkiniz yok.',
      serverError: 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.'
    },

    // Home Page
    home: {
      title: 'DashFRC\'ye Hoş Geldiniz! 🎉',
      subtitle: 'FRC takımınız için modern yönetim ve işbirliği platformu',
      searchPlaceholder: 'Takım adı veya numarası ile ara...',
      createTeam: 'Yeni Takım Oluştur',
      allTeams: 'Tüm Takımlar',
      myTeams: 'Benim Takımlarım',
      noTeamsFound: 'Takım bulunamadı',
      noResultsFor: 'için sonuç bulunamadı',
      firstTeamTitle: 'İlk Takımı Oluştur',
      welcomeDescription: 'FRC takımınız için modern yönetim ve işbirliği platformu',
      featureTaskTitle: 'Görev Yönetimi',
      featureTaskDesc: 'Takvim ile görevlerinizi planlayın',
      featureFeedTitle: 'Sosyal Feed',
      featureFeedDesc: 'Takım içi iletişim ve paylaşım',
      featureCollabTitle: 'Takım İşbirliği',
      featureCollabDesc: 'Üyelerinizle birlikte çalışın',
      loginToStart: 'Başlamak için giriş yapın veya kayıt olun',
      betaWarning: 'BETA sürümündeyiz. Lütfen hataları raporlayın.'
    },

    // Team Detail
    team: {
      number: 'Takım No',
      owner: 'Kurucu',
      founder: 'Kurucu',
      members: 'Üyeler',
      joinRequest: 'İstek Gönder',
      detail: 'Detay',
      teamDetail: 'Takım Detay',
      leave: 'Ayrıl',
      delete: 'Sil',
      membersCount: 'üye',
      requested: 'Katılma isteği gönderildi!',
      description: 'Açıklama'
    },

    // Profile
    profile: {
      editProfile: 'Profili Düzenle',
      stats: 'İstatistikler',
      teams: 'Takımlar',
      joinedTeams: 'Takım',
      aiMessages: 'AI Mesajı',
      tutorialsCompleted: 'Eğitim',
      teamsCreated: 'Oluşturulan',
      logout: 'Çıkış Yap',
      bio: 'Bio',
      location: 'Konum',
      website: 'Website',
      frcRole: 'FRC Rolü',
      gradYear: 'Mezuniyet Yılı',
      socialMedia: 'Sosyal Medya',
      github: 'GitHub kullanıcı adı',
      twitter: 'Twitter kullanıcı adı',
      linkedin: 'LinkedIn profil URL',
      noBio: 'Henüz bir bio eklenmemiş.',
      updateSuccess: 'Profil başarıyla güncellendi',
      updateError: 'Profil güncellenemedi',
      logoutConfirm: 'Çıkış yapmak için lütfen şifrenizi girin:',
      logoutEmin: 'Emin misiniz?',
      loading: 'Profil yükleniyor...',
      language: 'Dil Ayarları',
      chooseLanguage: 'Uygulama Dilini Seçin',
      turkish: 'Türkçe',
      english: 'İngilizce'
    },

    // Auth
    auth: {
      login: 'Giriş Yap',
      register: 'Kayıt Ol',
      username: 'Kullanıcı Adı',
      email: 'Email Adresi',
      password: 'Şifre',
      confirmPassword: 'Şifre Tekrar',
      forgotPassword: 'Şifremi Unuttum',
      noAccount: 'Henüz hesabınız yok mu?',
      hasAccount: 'Zaten hesabınız var mı?',
      loginNow: 'Giriş Yapın',
      registerNow: 'Hemen Kayıt Olun',
      placeholderUsername: 'Kullanıcı adınızı girin',
      placeholderEmail: 'Email adresinizi girin',
      placeholderPassword: 'Şifrenizi girin',
      placeholderConfirmPassword: 'Şifrenizi tekrar girin',
      errorRequired: 'Tüm alanlar gereklidir',
      errorPasswordMatch: 'Şifreler eşleşmiyor',
      errorInvalid: 'Geçersiz kullanıcı adı veya şifre'
    },

    // Team Form
    teamForm: {
      title: 'Yeni Takım Oluştur',
      name: 'Takım Adı',
      number: 'Takım Numarası',
      description: 'Takım Açıklaması',
      placeholderName: 'Örn: GitMechanics',
      placeholderNumber: 'Örn: 9483',
      placeholderDescription: 'Takımınız hakkında kısa bir açıklama...',
      create: 'Takımı Oluştur'
    },

    // Tutorials
    tutorials: {
      newAdd: 'Yeni Ekle',
      add: 'Ekle',
      pendingApproval: 'Onay Bekleyen Genel Eğitimler',
      noPending: 'Onay bekleyen eğitim yok.',
      createdBy: 'Oluşturan',
      approve: 'Onayla',
      reject: 'Reddet',
      teamTutorials: 'Takım İçi Eğitimler',
      teamTutorialsDesc: 'Takım eğitimleri oluşturulduğunda otomatik olarak yayınlanır. Onay gerektirmez.',
      allCategories: 'Tüm Kategoriler',
      noTutorials: 'Henüz eğitim yok',
      createFirst: 'İlk eğitimi sen oluştur!',
      createNew: 'Yeni Eğitim Oluştur',
      title: 'Başlık',
      content: 'İçerik',
      categories: 'Kategoriler',
      placeholderTitle: 'Eğitim başlığı',
      placeholderContent: 'Eğitim içeriğini buraya yazın... Markdown formatını kullanabilirsiniz!',
      teamInfo: '✅ Takım eğitimleri oluşturulduktan hemen sonra yayınlanır!',
      generalInfo: 'ℹ️ Genel eğitimler admin onayından sonra yayınlanır.',
      creating: 'Oluşturuluyor...',
      create: 'Oluştur'
    },

    // Games
    games: {
      backToGames: 'Oyunlara Dön',
      frcTrivia: 'FRC Trivia',
      reactionTime: 'Refleks Testi',
      gameOver: 'Oyun Bitti!',
      yourScore: 'Skorunuz',
      playAgain: 'Tekrar Oyna',
      question: 'Soru',
      score: 'Skor',
      start: 'Başla',
      waitForGreen: 'Yeşil olduğunda tıkla!',
      wait: 'Bekle...',
      clickNow: 'TİKLA!',
      tooEarly: 'Çok Erken!',
      clickedEarly: 'Yeşil olmadan tıkladın.',
      tryAgain: 'Tekrar Dene',
      reactionTimeLabel: 'Reaksiyon Süresi',
      clickWhenGreen: 'Yeşil olunca tıkla'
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
      ],
      selectModel: 'Select AI Model',
      modelsAvailable: '{{count}} models available',
      loadingModels: 'Loading models...',
      conversationHistory: 'Conversation History',
      history: 'History'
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
      logout: 'Logout',
      games: 'Games',
      ai: 'AI Assistant'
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
      backToMenu: 'Back to Menu',
      next: 'Next',
      previous: 'Previous',
      submit: 'Submit',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
      saving: 'Saving...',
      comingSoon: 'Coming Soon!',
      selected: 'Selected'
    },

    // Errors
    errors: {
      general: 'An error occurred. Please try again.',
      network: 'Network connection error.',
      notFound: 'Page not found.',
      unauthorized: 'You are not authorized for this action.',
      serverError: 'Server error. Please try again later.'
    },

    // Home Page
    home: {
      title: 'Welcome to DashFRC! 🎉',
      subtitle: 'Modern management and collaboration platform for your FRC team',
      searchPlaceholder: 'Search by team name or number...',
      createTeam: 'Create New Team',
      allTeams: 'All Teams',
      myTeams: 'My Teams',
      noTeamsFound: 'No teams found',
      noResultsFor: 'no results for',
      firstTeamTitle: 'Create First Team',
      welcomeDescription: 'Modern management and collaboration platform for your FRC team',
      featureTaskTitle: 'Task Management',
      featureTaskDesc: 'Plan your tasks with the calendar',
      featureFeedTitle: 'Social Feed',
      featureFeedDesc: 'In-team communication and sharing',
      featureCollabTitle: 'Team Collaboration',
      featureCollabDesc: 'Work together with your members',
      loginToStart: 'Login or register to get started',
      betaWarning: 'We are in BETA. Please report bugs.'
    },

    // Team Detail
    team: {
      number: 'Team No',
      owner: 'Founder',
      founder: 'Founder',
      members: 'Members',
      joinRequest: 'Send Request',
      detail: 'Detail',
      teamDetail: 'Team Detail',
      leave: 'Leave',
      delete: 'Delete',
      membersCount: 'members',
      requested: 'Join request sent!',
      description: 'Description'
    },

    // Profile
    profile: {
      editProfile: 'Edit Profile',
      stats: 'Statistics',
      teams: 'Teams',
      joinedTeams: 'Team',
      aiMessages: 'AI Message',
      tutorialsCompleted: 'Tutorial',
      teamsCreated: 'Created',
      logout: 'Log Out',
      bio: 'Bio',
      location: 'Location',
      website: 'Website',
      frcRole: 'FRC Role',
      gradYear: 'Graduation Year',
      socialMedia: 'Social Media',
      github: 'GitHub username',
      twitter: 'Twitter username',
      linkedin: 'LinkedIn profile URL',
      noBio: 'No bio added yet.',
      updateSuccess: 'Profile updated successfully',
      updateError: 'Profile could not be updated',
      logoutConfirm: 'Please enter your password to log out:',
      logoutEmin: 'Are you sure?',
      loading: 'Loading profile...',
      language: 'Language Settings',
      chooseLanguage: 'Choose Application Language',
      turkish: 'Turkish',
      english: 'English'
    },

    // Auth
    auth: {
      login: 'Log In',
      register: 'Register',
      username: 'Username',
      email: 'Email Address',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      forgotPassword: 'Forgot Password?',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      loginNow: 'Log In',
      registerNow: 'Register Now',
      placeholderUsername: 'Enter your username',
      placeholderEmail: 'Enter your email address',
      placeholderPassword: 'Enter your password',
      placeholderConfirmPassword: 'Re-enter your password',
      errorRequired: 'All fields are required',
      errorPasswordMatch: 'Passwords do not match',
      errorInvalid: 'Invalid username or password'
    },

    // Team Form
    teamForm: {
      title: 'Create New Team',
      name: 'Team Name',
      number: 'Team Number',
      description: 'Team Description',
      placeholderName: 'e.g. GitMechanics',
      placeholderNumber: 'e.g. 9483',
      placeholderDescription: 'Short description about your team...',
      create: 'Create Team'
    },

    // Tutorials
    tutorials: {
      newAdd: 'Add New',
      add: 'Add',
      pendingApproval: 'Pending General Tutorials',
      noPending: 'No pending tutorials.',
      createdBy: 'Created by',
      approve: 'Approve',
      reject: 'Reject',
      teamTutorials: 'Team Tutorials',
      teamTutorialsDesc: 'Team tutorials are published automatically when created. No approval required.',
      allCategories: 'All Categories',
      noTutorials: 'No tutorials yet',
      createFirst: 'Create the first tutorial!',
      createNew: 'Create New Tutorial',
      title: 'Title',
      content: 'Content',
      categories: 'Categories',
      placeholderTitle: 'Tutorial title',
      placeholderContent: 'Write tutorial content here... You can use Markdown format!',
      teamInfo: '✅ Team tutorials are published immediately after creation!',
      generalInfo: 'ℹ️ General tutorials are published after admin approval.',
      creating: 'Creating...',
      create: 'Create'
    },

    // Games
    games: {
      backToGames: 'Back to Games',
      frcTrivia: 'FRC Trivia',
      reactionTime: 'Reaction Test',
      gameOver: 'Game Over!',
      yourScore: 'Your Score',
      playAgain: 'Play Again',
      question: 'Question',
      score: 'Score',
      start: 'Start',
      waitForGreen: 'Click when it turns green!',
      wait: 'Wait...',
      clickNow: 'CLICK!',
      tooEarly: 'Too Early!',
      clickedEarly: 'You clicked before it turned green.',
      tryAgain: 'Try Again',
      reactionTimeLabel: 'Reaction Time',
      clickWhenGreen: 'Click when green'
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
export const t = (lang, key, data = {}) => {
  const keys = key.split('.')
  let value = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  if (!value) return key

  // Replace placeholders like {{count}}
  Object.keys(data).forEach(placeholder => {
    value = value.replace(`{{${placeholder}}}`, data[placeholder])
  })

  return value
}

export default translations
