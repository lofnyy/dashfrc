# 📚 DashFRC - Kod Dokümantasyonu

**Versiyon:** 0.28.1  
**Son Güncelleme:** 2024  
**Proje:** FRC Takım Yönetim ve İşbirliği Platformu

---

## 📋 İçindekiler

1. [Proje Genel Bakış](#proje-genel-bakış)
2. [Teknoloji Stack](#teknoloji-stack)
3. [Dosya Yapısı](#dosya-yapısı)
4. [Veritabanı Şeması](#veritabanı-şeması)
5. [Frontend Bileşenleri](#frontend-bileşenleri)
6. [Backend API](#backend-api)
7. [Özellikler](#özellikler)
8. [Güncelleme Geçmişi](#güncelleme-geçmişi)

---

## 🎯 Proje Genel Bakış

DashFRC, FIRST Robotics Competition (FRC) takımları için geliştirilmiş modern bir takım yönetim ve işbirliği platformudur. Kullanıcılar takım oluşturabilir, üye yönetimi yapabilir, görevler atayabilir, sosyal paylaşımlar yapabilir ve AI asistanı ile etkileşime geçebilir.

### Ana Özellikler:
- ✅ Kullanıcı kayıt ve giriş sistemi
- ✅ Takım oluşturma ve yönetimi
- ✅ Üye katılma istekleri sistemi
- ✅ Görev yönetimi (Takvim ve Kanban Board)
- ✅ Sosyal feed (Gönderiler ve beğeniler)
- ✅ Eğitim sistemi (Genel ve takıma özel)
- ✅ AI Asistanı (Çoklu model desteği)
- ✅ Kullanıcı profilleri ve istatistikler
- ✅ Takım landing page editörü
- ✅ Çoklu dil desteği (TR/EN)

---

## 🛠️ Teknoloji Stack

### Frontend
- **React 18.2.0** - UI framework
- **Vite 5.0.8** - Build tool ve dev server
- **TailwindCSS 3.3.6** - CSS framework
- **Lucide React 0.294.0** - İkon kütüphanesi
- **PostCSS & Autoprefixer** - CSS işleme

### Backend & Database
- **Supabase** - Backend-as-a-Service
  - PostgreSQL veritabanı
  - Row Level Security (RLS)
  - Realtime subscriptions
  - RESTful API
- **@supabase/supabase-js 2.39.0** - Supabase client

### AI Integration
- **Ollama** - Yerel AI model sunucusu
- **Llama 3.1, Llama 3.2, Mistral, Code Llama, Gemma 2** - Desteklenen modeller
- **Cloudflare Tunnel / ngrok** - Uzaktan erişim

---

## 📁 Dosya Yapısı

```
dashfrc/
├── src/
│   ├── App.jsx                      # Ana uygulama bileşeni
│   ├── main.jsx                     # React entry point
│   ├── index.css                    # Global CSS
│   ├── supabase.js                  # Supabase client config
│   ├── api.js                       # Tüm API çağrıları
│   ├── aiService.js                 # AI model servisi
│   ├── RichTextEditor.jsx           # Zengin metin editörü
│   ├── TeamDetailPage.jsx           # Takım detay sayfası
│   ├── TeamSettingsPage.jsx         # Takım ayarları
│   ├── TeamLandingPageEditor.jsx    # Landing page editörü
│   ├── TaskManagementBoard.jsx      # Kanban board
│   ├── TutorialsPage.jsx            # Eğitimler sayfası
│   ├── TutorialDetailPage.jsx       # Eğitim detayı
│   ├── AIAssistantPage.jsx          # AI asistan sayfası
│   ├── UserProfilePage.jsx          # Kullanıcı profili
│   └── i18n/
│       ├── translations.js          # Çeviri dosyaları
│       └── README.md                # i18n dokümantasyonu
├── supabase_schema_*.sql            # Veritabanı şema dosyaları
├── package.json                     # NPM dependencies
├── vite.config.js                   # Vite yapılandırması
├── tailwind.config.js               # Tailwind yapılandırması
├── postcss.config.js                # PostCSS yapılandırması
├── netlify.toml                     # Netlify deploy config
├── .env.example                     # Çevre değişkenleri örneği
└── README.md                        # Proje README

Dokümantasyon:
├── PROJE_DOKUMANTASYONU.md         # Detaylı proje dokümantasyonu
├── BASLANGIC_REHBERI.md            # Başlangıç rehberi
├── HIZLI_BASLANGIC.md              # Hızlı başlangıç
├── SUPABASE_SETUP.md               # Supabase kurulum
└── KOD_DOKUMANTASYONU.md           # Bu dosya
```

---

## 🗄️ Veritabanı Şeması

### Core Tables (supabase_schema_01_core.sql)

#### users
Sistem kullanıcıları
```sql
- id: BIGSERIAL PRIMARY KEY
- username: TEXT UNIQUE NOT NULL
- email: TEXT UNIQUE NOT NULL
- password: TEXT NOT NULL
- created_at: TIMESTAMPTZ
```

#### teams
FRC takımları
```sql
- id: BIGSERIAL PRIMARY KEY
- name: TEXT NOT NULL
- number: INTEGER UNIQUE NOT NULL
- description: TEXT
- logo_url: TEXT
- primary_color: TEXT DEFAULT '#3B82F6'
- secondary_color: TEXT DEFAULT '#8B5CF6'
- is_public: BOOLEAN DEFAULT true
- created_by: BIGINT REFERENCES users(id)
- created_at: TIMESTAMPTZ
```

#### team_members
Takım üyelik ilişkileri
```sql
- team_id: BIGINT REFERENCES teams(id)
- user_id: BIGINT REFERENCES users(id)
- role: TEXT ('owner', 'admin', 'member')
- joined_at: TIMESTAMPTZ
- PRIMARY KEY (team_id, user_id)
```

### User Profiles (supabase_schema_02_profiles.sql)

#### user_profiles
Kullanıcı profil bilgileri
```sql
- user_id: BIGINT PRIMARY KEY REFERENCES users(id)
- full_name: TEXT
- bio: TEXT
- avatar_url: TEXT
- location: TEXT
- website: TEXT
- github_username: TEXT
- twitter_username: TEXT
- linkedin_url: TEXT
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

#### user_statistics
Kullanıcı istatistikleri
```sql
- user_id: BIGINT PRIMARY KEY REFERENCES users(id)
- teams_joined: INTEGER DEFAULT 0
- tasks_completed: INTEGER DEFAULT 0
- posts_created: INTEGER DEFAULT 0
- tutorials_created: INTEGER DEFAULT 0
- ai_messages_sent: INTEGER DEFAULT 0
- last_active_at: TIMESTAMPTZ
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

### Team Features (supabase_schema_03_team_features.sql)

#### join_requests
Takıma katılma istekleri
```sql
- id: BIGSERIAL PRIMARY KEY
- team_id: BIGINT REFERENCES teams(id)
- user_id: BIGINT REFERENCES users(id)
- status: TEXT ('pending', 'approved', 'rejected')
- reviewed_by: BIGINT REFERENCES users(id)
- reviewed_at: TIMESTAMPTZ
- created_at: TIMESTAMPTZ
```

#### posts
Takım sosyal feed gönderileri
```sql
- id: BIGSERIAL PRIMARY KEY
- team_id: BIGINT REFERENCES teams(id)
- created_by: BIGINT REFERENCES users(id)
- content: TEXT NOT NULL
- created_at: TIMESTAMPTZ
```

#### post_likes
Gönderi beğenileri
```sql
- post_id: BIGINT REFERENCES posts(id)
- user_id: BIGINT REFERENCES users(id)
- created_at: TIMESTAMPTZ
- PRIMARY KEY (post_id, user_id)
```

#### team_landing_pages
Takım landing sayfaları
```sql
- team_id: BIGINT PRIMARY KEY REFERENCES teams(id)
- html_content: TEXT
- css_content: TEXT
- js_content: TEXT
- is_active: BOOLEAN DEFAULT false
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

### Tasks (supabase_schema_04_tasks.sql)

#### tasks (Takvim görünümü için)
```sql
- id: BIGSERIAL PRIMARY KEY
- team_id: BIGINT REFERENCES teams(id)
- title: TEXT NOT NULL
- date: DATE NOT NULL
- completed: BOOLEAN DEFAULT false
- created_by: BIGINT REFERENCES users(id)
- created_at: TIMESTAMPTZ
```

#### task_columns (Kanban board kolonları)
```sql
- id: BIGSERIAL PRIMARY KEY
- team_id: BIGINT REFERENCES teams(id)
- title: TEXT NOT NULL
- color: TEXT DEFAULT '#3B82F6'
- position: INTEGER NOT NULL
- created_at: TIMESTAMPTZ
```

#### task_cards (Kanban board kartları)
```sql
- id: BIGSERIAL PRIMARY KEY
- column_id: BIGINT REFERENCES task_columns(id)
- team_id: BIGINT REFERENCES teams(id)
- title: TEXT NOT NULL
- description: TEXT
- position: INTEGER NOT NULL
- due_date: DATE
- priority: TEXT ('low', 'medium', 'high')
- assigned_to: BIGINT REFERENCES users(id)
- created_by: BIGINT REFERENCES users(id)
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

#### task_labels
Görev etiketleri
```sql
- id: BIGSERIAL PRIMARY KEY
- team_id: BIGINT REFERENCES teams(id)
- name: TEXT NOT NULL
- color: TEXT NOT NULL
- created_at: TIMESTAMPTZ
```

#### task_card_labels
Kart-etiket ilişkileri
```sql
- card_id: BIGINT REFERENCES task_cards(id)
- label_id: BIGINT REFERENCES task_labels(id)
- PRIMARY KEY (card_id, label_id)
```

### Tutorials (supabase_schema_05_tutorials.sql)

#### tutorial_categories
Eğitim kategorileri
```sql
- id: BIGSERIAL PRIMARY KEY
- name: TEXT UNIQUE NOT NULL
- description: TEXT
- icon: TEXT
- created_at: TIMESTAMPTZ
```

#### tutorials
Eğitim içerikleri
```sql
- id: BIGSERIAL PRIMARY KEY
- title: TEXT NOT NULL
- content: TEXT NOT NULL
- type: TEXT ('general', 'team')
- team_id: BIGINT REFERENCES teams(id)
- status: TEXT ('pending', 'approved', 'rejected')
- created_by: BIGINT REFERENCES users(id)
- approved_by: BIGINT REFERENCES users(id)
- approved_at: TIMESTAMPTZ
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

#### tutorial_category_relations
Eğitim-kategori ilişkileri
```sql
- tutorial_id: BIGINT REFERENCES tutorials(id)
- category_id: BIGINT REFERENCES tutorial_categories(id)
- PRIMARY KEY (tutorial_id, category_id)
```

#### tutorial_likes
Eğitim beğenileri
```sql
- tutorial_id: BIGINT REFERENCES tutorials(id)
- user_id: BIGINT REFERENCES users(id)
- created_at: TIMESTAMPTZ
- PRIMARY KEY (tutorial_id, user_id)
```

#### tutorial_comments
Eğitim yorumları
```sql
- id: BIGSERIAL PRIMARY KEY
- tutorial_id: BIGINT REFERENCES tutorials(id)
- user_id: BIGINT REFERENCES users(id)
- content: TEXT NOT NULL
- created_at: TIMESTAMPTZ
```

#### tutorial_images
Eğitim görselleri
```sql
- id: BIGSERIAL PRIMARY KEY
- tutorial_id: BIGINT REFERENCES tutorials(id)
- image_url: TEXT NOT NULL
- caption: TEXT
- position: INTEGER DEFAULT 0
- created_at: TIMESTAMPTZ
```

### Functions & Admin (supabase_schema_06_functions.sql)

#### ai_conversations
AI konuşmaları
```sql
- id: BIGSERIAL PRIMARY KEY
- user_id: BIGINT REFERENCES users(id)
- title: TEXT NOT NULL
- created_at: TIMESTAMPTZ
- updated_at: TIMESTAMPTZ
```

#### ai_messages
AI mesajları
```sql
- id: BIGSERIAL PRIMARY KEY
- conversation_id: BIGINT REFERENCES ai_conversations(id)
- role: TEXT ('user', 'assistant')
- content: TEXT NOT NULL
- created_at: TIMESTAMPTZ
```

#### admin_users
Admin kullanıcılar
```sql
- user_id: BIGINT PRIMARY KEY REFERENCES users(id)
- granted_by: BIGINT REFERENCES users(id)
- granted_at: TIMESTAMPTZ DEFAULT NOW()
```

### Row Level Security (supabase_schema_07_rls.sql)

Tüm tablolar için RLS politikaları:
- Public read access (users, teams, posts, vb.)
- Authenticated write access
- Owner-based permissions (team management, post deletion)
- Admin-only access (tutorial approval)

---

## 🎨 Frontend Bileşenleri

### 1. App.jsx
**Amaç:** Ana uygulama bileşeni ve routing  
**Özellikler:**
- Kullanıcı kimlik doğrulama
- Takım listesi ve arama
- Modal yönetimi (Login, Register, Create Team)
- View mode yönetimi (home, team-detail, tutorials, ai-assistant, profile)
- LocalStorage ile state persistence
- Beta uyarı sistemi

**State Yönetimi:**
```javascript
- currentUser: Giriş yapmış kullanıcı
- teams: Tüm takımlar
- users: Tüm kullanıcılar
- searchQuery: Arama sorgusu
- viewMode: Aktif sayfa
- selectedTeam: Seçili takım
```

### 2. TeamDetailPage.jsx
**Amaç:** Takım detay sayfası ve takım içi özellikler  
**Özellikler:**
- Takım bilgileri görüntüleme
- Üye yönetimi (ekleme, çıkarma)
- Katılma istekleri onaylama/reddetme
- Sekme sistemi: Feed, Takvim, Kanban Board, Eğitimler, Ayarlar, Landing Page
- Görev yönetimi (takvim ve kanban)
- Sosyal feed (gönderiler ve beğeniler)
- Takıma özel eğitimler

**Sekmeler:**
- **Feed:** Sosyal paylaşımlar
- **Takvim:** Tarih bazlı görev yönetimi
- **Kanban:** Sürükle-bırak görev panosu
- **Eğitimler:** Takıma özel eğitim içerikleri
- **Ayarlar:** Takım ayarları ve özelleştirme
- **Landing Page:** Özel takım sayfası editörü

### 3. TaskManagementBoard.jsx
**Amaç:** Kanban tarzı görev yönetim panosu  
**Özellikler:**
- Sürükle-bırak ile görev taşıma
- Kolon ekleme/düzenleme/silme
- Kart oluşturma ve düzenleme
- Etiket sistemi
- Öncelik seviyeleri (low, medium, high)
- Görev atama
- Bitiş tarihi takibi

**Kullanılan Teknolojiler:**
- HTML5 Drag & Drop API
- Responsive tasarım
- Renk kodlaması

### 4. TutorialsPage.jsx
**Amaç:** Eğitim içeriklerini listeleme ve yönetme  
**Özellikler:**
- Genel ve takıma özel eğitimler
- Kategori filtreleme
- Arama fonksiyonu
- Eğitim oluşturma (zengin metin editörü)
- Onay sistemi (admin/team owner)
- Beğeni ve yorum sistemi

**Roller:**
- **Admin:** Genel eğitimleri onaylar
- **Team Owner:** Takım eğitimlerini onaylar
- **User:** Eğitim oluşturur ve görüntüler

### 5. AIAssistantPage.jsx
**Amaç:** AI asistan ile sohbet arayüzü  
**Özellikler:**
- Çoklu model desteği (Llama 3.1, 3.2, Mistral, Code Llama, Gemma 2)
- Konuşma geçmişi
- Yeni konuşma oluşturma
- Konuşma silme
- Model seçimi
- Markdown formatında yanıtlar
- Kod blokları syntax highlighting

**Desteklenen Modeller:**
- Llama 3.1 (8B) - Genel amaçlı
- Llama 3.2 (3B) - Hızlı ve hafif
- Mistral (7B) - Verimli
- Code Llama (7B) - Kod odaklı
- Gemma 2 (9B) - Google modeli

### 6. UserProfilePage.jsx
**Amaç:** Kullanıcı profil yönetimi ve istatistikler  
**Özellikler:**
- Profil bilgileri düzenleme
- Avatar, bio, sosyal medya linkleri
- Kullanıcı istatistikleri
- Katıldığı takımlar
- Aktivite geçmişi
- Çıkış yapma

### 7. TeamSettingsPage.jsx
**Amaç:** Takım ayarları ve özelleştirme  
**Özellikler:**
- Takım bilgileri düzenleme
- Logo yükleme
- Renk teması özelleştirme
- Gizlilik ayarları
- Takım silme

### 8. TeamLandingPageEditor.jsx
**Amaç:** Özel takım landing sayfası oluşturma  
**Özellikler:**
- HTML/CSS/JS editörü
- Canlı önizleme
- Şablon sistemi
- Aktif/pasif durumu
- Responsive tasarım

### 9. RichTextEditor.jsx
**Amaç:** Zengin metin düzenleme bileşeni  
**Özellikler:**
- Formatlamalar (bold, italic, underline)
- Başlıklar (H1, H2, H3)
- Listeler (ordered, unordered)
- Kod blokları
- Linkler
- Görsel ekleme

---

## 🔌 Backend API (api.js)

### User API
```javascript
userAPI.register(username, email, password)
userAPI.login(username, password)
userAPI.getAll()
```

### Team API
```javascript
teamAPI.create(name, number, description, createdBy)
teamAPI.getAll()
teamAPI.join(teamId, userId)
teamAPI.leave(teamId, userId)
teamAPI.removeMember(teamId, memberId, ownerId)
teamAPI.delete(teamId, userId)
teamAPI.requestJoin(teamId, userId)
teamAPI.hasPendingRequest(teamId, userId)
teamAPI.cancelJoinRequest(teamId, userId)
teamAPI.getJoinRequests(teamId)
teamAPI.approveJoinRequest(requestId, teamId, userId)
teamAPI.rejectJoinRequest(requestId, teamId, userId)
```

### Task API
```javascript
taskAPI.getAll(teamId)
taskAPI.create(teamId, title, date, createdBy)
taskAPI.toggle(taskId)
taskAPI.delete(taskId)
```

### Task Management API
```javascript
taskManagementAPI.getColumns(teamId)
taskManagementAPI.createColumn(teamId, title, color)
taskManagementAPI.updateColumn(columnId, updates)
taskManagementAPI.deleteColumn(columnId)
taskManagementAPI.getCards(teamId)
taskManagementAPI.createCard(columnId, teamId, cardData)
taskManagementAPI.updateCard(cardId, updates)
taskManagementAPI.deleteCard(cardId)
taskManagementAPI.getLabels(teamId)
taskManagementAPI.createLabel(teamId, name, color)
taskManagementAPI.deleteLabel(labelId)
```

### Post API
```javascript
postAPI.getAll(teamId)
postAPI.create(teamId, content, createdBy)
postAPI.like(postId, userId)
postAPI.delete(postId, userId)
```

### Tutorial API
```javascript
tutorialAPI.getAll(type, teamId)
tutorialAPI.getPending(userId, teamId)
tutorialAPI.create(title, content, type, teamId, createdBy, categories)
tutorialAPI.approve(tutorialId, userId)
tutorialAPI.reject(tutorialId, userId)
tutorialAPI.like(tutorialId, userId)
tutorialAPI.addComment(tutorialId, userId, content)
tutorialAPI.getComments(tutorialId)
tutorialAPI.getCategories()
tutorialAPI.delete(tutorialId, userId)
tutorialAPI.updateContent(tutorialId, content, userId)
```

### AI Conversation API
```javascript
aiConversationAPI.getAll(userId)
aiConversationAPI.create(userId, title)
aiConversationAPI.update(conversationId, title)
aiConversationAPI.delete(conversationId)
aiConversationAPI.getMessages(conversationId)
aiConversationAPI.addMessage(conversationId, role, content)
```

### User Profile API
```javascript
userProfileAPI.get(userId)
userProfileAPI.update(userId, profileData)
userProfileAPI.getStats(userId)
userProfileAPI.updateStats(userId, stats)
userProfileAPI.incrementAIMessages(userId)
```

### Team Landing Page API
```javascript
teamLandingPageAPI.get(teamId)
teamLandingPageAPI.upsert(teamId, content)
teamLandingPageAPI.toggleActive(teamId, isActive)
```

### Admin API
```javascript
adminAPI.isAdmin(userId)
adminAPI.makeAdmin(userId, grantedBy)
```

---

## 🤖 AI Service (aiService.js)

### Desteklenen Modeller
```javascript
AI_MODELS = {
  'llama3.1:latest': Llama 3.1 (8B)
  'llama3.2:latest': Llama 3.2 (3B)
  'mistral:latest': Mistral (7B)
  'codellama:7b': Code Llama 7B
  'gemma2:latest': Gemma 2 (9B)
}
```

### API Fonksiyonları
```javascript
aiService.getAvailableModels()
aiService.chat(message, conversationHistory, selectedModel)
aiService.chatStream(message, conversationHistory, onChunk)
aiService.checkHealth()
```

### Yapılandırma
- **VITE_AI_API_URL:** AI model endpoint
- **VITE_AI_MODEL_NAME:** Varsayılan model
- **VITE_AI_API_KEY:** API anahtarı (opsiyonel)

**Desteklenen Platformlar:**
- Localhost (Ollama)
- Cloudflare Tunnel
- ngrok (CORS proxy ile)
- RunPod

---

## 🌍 Çoklu Dil Desteği (i18n)

### translations.js
Türkçe ve İngilizce çeviriler:
```javascript
translations = {
  tr: { ... },
  en: { ... }
}
```

**Desteklenen Diller:**
- 🇹🇷 Türkçe (varsayılan)
- 🇬🇧 English

**Kullanım:**
```javascript
import { useTranslation } from './i18n/translations'
const { t, language, setLanguage } = useTranslation()
```

---

## 📦 Deployment

### Netlify
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Environment Variables
```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_AI_API_URL=https://your-ai-endpoint.com
VITE_AI_MODEL_NAME=llama3.1:latest
VITE_AI_API_KEY=optional-api-key
```

---

## 📝 Güncelleme Geçmişi

### v0.28.1 (Mevcut)
**Tarih:** 2024  
**Değişiklikler:**
- ✅ Kullanıcı profil sistemi eklendi
- ✅ Kullanıcı istatistikleri eklendi
- ✅ AI asistan çoklu model desteği
- ✅ Kanban board görev yönetimi
- ✅ Takım landing page editörü
- ✅ Eğitim sistemi (genel ve takıma özel)
- ✅ Katılma istekleri sistemi
- ✅ Sosyal feed ve beğeni sistemi
- ✅ Zengin metin editörü
- ✅ Responsive tasarım iyileştirmeleri
- ✅ Beta uyarı sistemi
- ✅ LocalStorage ile state persistence

### v0.27.0
**Değişiklikler:**
- Takım ayarları sayfası eklendi
- Renk teması özelleştirme
- Logo yükleme sistemi

### v0.26.0
**Değişiklikler:**
- Tutorial sistemi eklendi
- Kategori filtreleme
- Admin onay sistemi

### v0.25.0
**Değişiklikler:**
- AI asistan eklendi
- Konuşma geçmişi
- Model seçimi

### v0.24.0
**Değişiklikler:**
- Kanban board eklendi
- Sürükle-bırak özelliği
- Etiket sistemi

### v0.23.0
**Değişiklikler:**
- Sosyal feed eklendi
- Gönderi oluşturma
- Beğeni sistemi

### v0.22.0
**Değişiklikler:**
- Takvim görünümü eklendi
- Görev yönetimi
- Tarih bazlı filtreleme

### v0.21.0
**Değişiklikler:**
- Takım detay sayfası eklendi
- Sekme sistemi
- Üye yönetimi

### v0.20.0
**Değişiklikler:**
- Supabase entegrasyonu
- PostgreSQL veritabanı
- Row Level Security

### v0.1.0 - v0.19.0
**Değişiklikler:**
- İlk versiyon
- Temel kullanıcı sistemi
- Takım oluşturma
- SQLite backend (eski)

---

## 🔐 Güvenlik

### Row Level Security (RLS)
- Tüm tablolar RLS ile korunuyor
- Public read, authenticated write
- Owner-based permissions
- Admin-only operations

### Şifre Güvenliği
⚠️ **ÖNEMLİ:** Şu anda şifreler plain text olarak saklanıyor (demo amaçlı)  
🔒 **Production için:** bcrypt veya Supabase Auth kullanılmalı

### API Güvenliği
- CORS yapılandırması
- Environment variables
- API key desteği (opsiyonel)

---

## 🚀 Gelecek Özellikler

### Planlanan
- [ ] Şifre hash'leme (bcrypt)
- [ ] Email doğrulama
- [ ] Şifre sıfırlama
- [ ] Gerçek zamanlı bildirimler
- [ ] Dosya yükleme (resim, döküman)
- [ ] Takım chat sistemi
- [ ] Video konferans entegrasyonu
- [ ] Mobil uygulama (React Native)
- [ ] PWA desteği
- [ ] Dark mode
- [ ] Daha fazla dil desteği

### Geliştirme Altında
- [ ] Performance optimizasyonları
- [ ] Test coverage artırma
- [ ] Dokümantasyon iyileştirme
- [ ] Accessibility (a11y) iyileştirmeleri

---

## 📞 Destek ve Katkı

### Hata Bildirimi
GitHub Issues üzerinden hata bildirebilirsiniz.

### Katkıda Bulunma
1. Fork yapın
2. Feature branch oluşturun
3. Değişikliklerinizi commit edin
4. Pull request açın

### İletişim
- GitHub: [Repository Link]
- Email: [Contact Email]

---

## 📄 Lisans

MIT License - Detaylar için LICENSE dosyasına bakın.

---

**Son Güncelleme:** 2024  
**Versiyon:** 0.28.1  
**Geliştirici:** DashFRC Team
