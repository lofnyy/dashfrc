# 🚀 DashFRC - Proje Dokümantasyonu

## 📋 İçindekiler
1. [Proje Özeti](#proje-özeti)
2. [Teknoloji Stack](#teknoloji-stack)
3. [Veritabanı Yapısı](#veritabanı-yapısı)
4. [Dosya Yapısı](#dosya-yapısı)
5. [Özellikler](#özellikler)
6. [API Fonksiyonları](#api-fonksiyonları)
7. [Kurulum ve Deploy](#kurulum-ve-deploy)

---

## 🎯 Proje Özeti

**DashFRC**, FRC (FIRST Robotics Competition) takımları için geliştirilmiş modern bir takım yönetim ve işbirliği platformudur.

### Ana Özellikler:
- ✅ Takım oluşturma ve yönetimi
- ✅ Görev yönetimi (takvim ile)
- ✅ Sosyal feed (takım içi iletişim)
- ✅ Eğitim sistemi (genel ve takım içi)
- ✅ Zengin metin editörü (Markdown, kod, resim, video)
- ✅ Admin sistemi
- ✅ Kullanıcı yönetimi

---

## 🛠️ Teknoloji Stack

### Frontend:
- **React 18.2.0** - UI framework
- **Vite 5.0.8** - Build tool
- **TailwindCSS 3.3.6** - Styling
- **Lucide React 0.294.0** - Icons

### Backend:
- **Supabase** - PostgreSQL database
- **@supabase/supabase-js 2.39.0** - Database client

### Deployment:
- **Netlify** - Hosting ve CI/CD
- **GitHub** - Version control

---

## 🗄️ Veritabanı Yapısı

### Tablolar ve SQL Dosyaları:

#### 1. `SUPABASE_TABLES.sql` - Ana Tablolar
```
📁 d:\dashfrc\SUPABASE_TABLES.sql
```

**Tablolar:**
- **users** - Kullanıcı bilgileri
  - id, username, email, password, created_at
  
- **teams** - Takım bilgileri
  - id, name, number, description, created_by, created_at
  
- **team_members** - Takım üyelikleri
  - team_id, user_id, joined_at
  
- **tasks** - Görevler
  - id, team_id, title, date, completed, created_by, created_at
  
- **posts** - Sosyal feed gönderileri
  - id, team_id, content, created_by, created_at
  
- **post_likes** - Gönderi beğenileri
  - post_id, user_id

#### 2. `TUTORIALS_TABLES.sql` - Eğitim Sistemi Tabloları
```
📁 d:\dashfrc\TUTORIALS_TABLES.sql
```

**Tablolar:**
- **tutorials** - Eğitim içerikleri
  - id, title, content, type (general/team), team_id, created_by, status (pending/approved/rejected), approved_by, approved_at, created_at, updated_at
  
- **tutorial_categories** - Eğitim kategorileri
  - id, name, description, icon, created_at
  - Varsayılan kategoriler: Programlama, Mekanik, Elektrik, Strategi, Takım Yönetimi, Başlangıç
  
- **tutorial_category_relations** - Eğitim-kategori ilişkileri
  - tutorial_id, category_id
  
- **tutorial_likes** - Eğitim beğenileri
  - tutorial_id, user_id
  
- **tutorial_comments** - Eğitim yorumları
  - id, tutorial_id, user_id, content, created_at
  
- **admin_users** - Admin yetkileri
  - user_id, granted_at, granted_by

#### 3. `TUTORIAL_IMAGES.sql` - Resim Tablosu (Opsiyonel)
```
📁 d:\dashfrc\TUTORIAL_IMAGES.sql
```

**Tablo:**
- **tutorial_images** - Eğitim resimleri
  - id, tutorial_id, image_url, caption, position, uploaded_by, created_at

---

## 📂 Dosya Yapısı

```
d:\dashfrc\
│
├── 📁 src/                          # Kaynak kodlar
│   ├── App.jsx                      # Ana uygulama component'i
│   ├── TeamDetailPage.jsx           # Takım detay sayfası
│   ├── TutorialsPage.jsx            # Eğitimler listesi sayfası
│   ├── TutorialDetailPage.jsx       # Eğitim detay sayfası
│   ├── RichTextEditor.jsx           # Zengin metin editörü
│   ├── api.js                       # API fonksiyonları
│   ├── supabase.js                  # Supabase client
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global CSS
│
├── 📁 server/                       # Backend (artık kullanılmıyor)
│   └── (eski SQLite dosyaları)
│
├── 📄 index.html                    # HTML template
├── 📄 package.json                  # NPM bağımlılıkları
├── 📄 vite.config.js                # Vite konfigürasyonu
├── 📄 tailwind.config.js            # TailwindCSS konfigürasyonu
├── 📄 postcss.config.js             # PostCSS konfigürasyonu
├── 📄 netlify.toml                  # Netlify deploy ayarları
├── 📄 .env.example                  # Environment variables örneği
│
├── 📄 SUPABASE_TABLES.sql           # Ana tablolar SQL
├── 📄 TUTORIALS_TABLES.sql          # Eğitim tabloları SQL
├── 📄 TUTORIAL_IMAGES.sql           # Resim tablosu SQL
│
├── 📄 SUPABASE_SETUP.md             # Supabase kurulum rehberi
├── 📄 DEPLOY_FINAL.md               # Deploy rehberi
├── 📄 DEPLOY.md                     # Eski deploy rehberi
└── 📄 README.md                     # Proje README
```

---

## ✨ Özellikler

### 1. 👥 Kullanıcı Yönetimi
**Dosya:** `src/App.jsx`, `src/api.js`

**Özellikler:**
- Kayıt olma (username, email, password)
- Giriş yapma
- Oturum yönetimi (localStorage)
- Kullanıcı profili

**API Fonksiyonları:**
```javascript
userAPI.register(username, email, password)
userAPI.login(username, password)
userAPI.getAll()
```

---

### 2. 🏆 Takım Yönetimi
**Dosya:** `src/App.jsx`, `src/TeamDetailPage.jsx`, `src/api.js`

**Özellikler:**
- Takım oluşturma (isim, numara, açıklama)
- Takıma katılma/ayrılma
- Takım silme (sadece kurucu)
- Takım üyelerini görüntüleme
- Takım arama ve filtreleme

**API Fonksiyonları:**
```javascript
teamAPI.create(name, number, description, createdBy)
teamAPI.getAll()
teamAPI.join(teamId, userId)
teamAPI.leave(teamId, userId)
teamAPI.delete(teamId, userId)
```

---

### 3. 📅 Görev Yönetimi
**Dosya:** `src/TeamDetailPage.jsx`, `src/api.js`

**Özellikler:**
- Takvim görünümü
- Gün seçerek görev ekleme
- Görev tamamlama/geri alma
- Görev silme
- Tarih bazlı görev listeleme

**API Fonksiyonları:**
```javascript
taskAPI.getAll(teamId)
taskAPI.create(teamId, title, date, createdBy)
taskAPI.toggle(taskId)
taskAPI.delete(taskId)
```

---

### 4. 💬 Sosyal Feed
**Dosya:** `src/TeamDetailPage.jsx`, `src/api.js`

**Özellikler:**
- Gönderi oluşturma
- Gönderi beğenme/beğeniyi kaldırma
- Gönderi silme (sadece sahibi)
- Kullanıcı avatarları
- Zaman damgaları

**API Fonksiyonları:**
```javascript
postAPI.getAll(teamId)
postAPI.create(teamId, content, createdBy)
postAPI.like(postId, userId)
postAPI.delete(postId, userId)
```

---

### 5. 📚 Eğitim Sistemi
**Dosyalar:** 
- `src/TutorialsPage.jsx` - Liste sayfası
- `src/TutorialDetailPage.jsx` - Detay sayfası
- `src/RichTextEditor.jsx` - Editör
- `src/api.js` - API fonksiyonları

#### 5.1 Genel Eğitimler
**Özellikler:**
- Herkes görebilir
- Herkes oluşturabilir
- Admin onayı gerekir
- Kategori filtreleme
- Arama özelliği

#### 5.2 Takım İçi Eğitimler
**Özellikler:**
- Sadece takım üyeleri görebilir
- Takım üyeleri oluşturabilir
- Takım kurucusu onaylar

#### 5.3 Zengin İçerik Editörü
**Dosya:** `src/RichTextEditor.jsx`

**Desteklenen Formatlar:**
- **Kalın metin:** `**metin**`
- *İtalik metin:* `*metin*`
- `Kod:` `` `kod` ``
- Kod blokları: ` ```kod``` `
- Başlıklar: `# H1`, `## H2`, `### H3`
- Listeler: `- liste` veya `1. liste`
- Resimler: `![alt](url)`
- YouTube videoları: `[video:youtube-id]`
- Linkler: `[metin](url)`

**Özellikler:**
- Canlı önizleme
- Toolbar ile kolay ekleme
- Markdown desteği
- Responsive tasarım

**API Fonksiyonları:**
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

---

### 6. 👑 Admin Sistemi
**Dosya:** `src/api.js`

**Özellikler:**
- Admin yetkisi kontrolü
- Genel eğitimleri onaylama/reddetme
- Admin kullanıcı ekleme

**API Fonksiyonları:**
```javascript
adminAPI.isAdmin(userId)
adminAPI.makeAdmin(userId, grantedBy)
```

**Admin Yapma (SQL):**
```sql
INSERT INTO admin_users (user_id) VALUES (1);
```

---

## 🔌 API Fonksiyonları

### Dosya: `src/api.js`

#### Supabase Client
**Dosya:** `src/supabase.js`
```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

#### API Modülleri:
1. **userAPI** - Kullanıcı işlemleri
2. **teamAPI** - Takım işlemleri
3. **taskAPI** - Görev işlemleri
4. **postAPI** - Sosyal feed işlemleri
5. **tutorialAPI** - Eğitim işlemleri
6. **adminAPI** - Admin işlemleri

---

## 🎨 Component Yapısı

### 1. App.jsx (Ana Component)
**Konum:** `src/App.jsx`

**Sorumluluklar:**
- Kullanıcı authentication
- Takım listesi görünümü
- Modal yönetimi (login, register, create team)
- Routing (home, team-detail, tutorials)

**State:**
- currentUser, users, teams
- Modal durumları
- Form inputları
- viewMode (home/team-detail/tutorials)

---

### 2. TeamDetailPage.jsx
**Konum:** `src/TeamDetailPage.jsx`

**Sorumluluklar:**
- Takım bilgileri görüntüleme
- Takvim ve görev yönetimi
- Sosyal feed
- Üye listesi

**State:**
- tasks, posts
- Takvim durumu
- Form inputları

---

### 3. TutorialsPage.jsx
**Konum:** `src/TutorialsPage.jsx`

**Sorumluluklar:**
- Eğitim listesi
- Kategori filtreleme
- Arama
- Onay bekleyen eğitimler (admin/owner)
- Eğitim oluşturma modal'ı

**State:**
- tutorials, pendingTutorials, categories
- selectedTutorial
- Form inputları

---

### 4. TutorialDetailPage.jsx
**Konum:** `src/TutorialDetailPage.jsx`

**Sorumluluklar:**
- Eğitim içeriği görüntüleme
- Markdown rendering
- Beğeni sistemi
- Yorum sistemi
- İçerik düzenleme (owner)

**State:**
- comments, likes
- isEditing, editedContent

---

### 5. RichTextEditor.jsx
**Konum:** `src/RichTextEditor.jsx`

**Sorumluluklar:**
- Zengin metin editörü UI
- Markdown toolbar
- Canlı önizleme
- Format ekleme fonksiyonları

**Props:**
- value, onChange, placeholder

---

## 🚀 Kurulum ve Deploy

### 1. Yerel Geliştirme

```bash
# Bağımlılıkları yükle
npm install

# .env dosyası oluştur
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Geliştirme sunucusunu başlat
npm run dev
```

### 2. Supabase Kurulumu

**Adımlar:**
1. https://supabase.com → Proje oluştur
2. SQL Editor'de tabloları oluştur:
   - `SUPABASE_TABLES.sql` çalıştır
   - `TUTORIALS_TABLES.sql` çalıştır
   - `TUTORIAL_IMAGES.sql` çalıştır (opsiyonel)
3. API Keys'i al (Settings > API)
4. RLS'yi kapat (Authentication > Policies)
5. İlk admin kullanıcısını ekle:
   ```sql
   INSERT INTO admin_users (user_id) VALUES (1);
   ```

### 3. Netlify Deploy

**Dosya:** `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

**Adımlar:**
1. GitHub'a push
2. Netlify'de "Import from GitHub"
3. Environment variables ekle:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

---

## 📝 Environment Variables

**Dosya:** `.env.example`

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Netlify'de Ayarlama:**
Site Settings > Environment variables > Add variable

---

## 🎯 Önemli Notlar

### 1. Veritabanı
- **Supabase PostgreSQL** kullanılıyor
- Eski SQLite backend kaldırıldı
- Tüm veriler kalıcı

### 2. Authentication
- Basit username/password sistemi
- localStorage ile oturum yönetimi
- Gelecekte Supabase Auth eklenebilir

### 3. Dosya Yükleme
- Şu an URL bazlı resim ekleme
- Imgur, ImgBB gibi servisler kullanılabilir
- Gelecekte Supabase Storage eklenebilir

### 4. Admin Sistemi
- İlk admin manuel SQL ile eklenir
- Admin'ler genel eğitimleri onaylar
- Takım kurucuları takım eğitimlerini onaylar

---

## 🔄 Git Workflow

```bash
# Değişiklikleri ekle
git add .

# Commit
git commit -m "Açıklama"

# Push (Netlify otomatik deploy eder)
git push origin main
```

---

## 📚 Kaynaklar

- **React Docs:** https://react.dev
- **Supabase Docs:** https://supabase.com/docs
- **TailwindCSS Docs:** https://tailwindcss.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Lucide Icons:** https://lucide.dev

---

## 🎉 Proje Durumu

✅ **Tamamlanan Özellikler:**
- Kullanıcı yönetimi
- Takım yönetimi
- Görev yönetimi (takvim)
- Sosyal feed
- Eğitim sistemi (genel + takım içi)
- Zengin metin editörü
- Admin sistemi
- Markdown desteği
- Resim ve video ekleme
- Yorum sistemi
- Beğeni sistemi

🚀 **Canlı:** https://your-site.netlify.app

---

## 👨‍💻 Geliştirici Notları

### Kod Standartları:
- React Hooks kullanımı
- Functional components
- TailwindCSS utility classes
- Async/await pattern
- Error handling

### Performans:
- Lazy loading (gerekirse eklenebilir)
- Memoization (gerekirse eklenebilir)
- Optimistic updates

### Güvenlik:
- Input validation
- SQL injection koruması (Supabase)
- XSS koruması (React)

---

**Son Güncelleme:** 25 Ekim 2025  
**Versiyon:** 1.0.0  
**Geliştirici:** DashFRC Team
