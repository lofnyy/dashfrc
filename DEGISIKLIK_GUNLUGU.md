# 📋 Değişiklik Günlüğü (Changelog)

Bu dosya, DashFRC projesinde yapılan tüm güncellemeleri ve değişiklikleri kronolojik olarak takip eder.

---

## 📅 Güncelleme Formatı

Her güncelleme şu formatta kaydedilir:

```markdown
### [Versiyon] - YYYY-MM-DD
**Güncelleme Türü:** [Özellik / Düzeltme / İyileştirme / Güvenlik]

#### Eklenenler ✅
- Yeni özellik açıklaması

#### Değiştirilenenler 🔄
- Değiştirilen özellik açıklaması

#### Düzeltilenler 🐛
- Düzeltilen hata açıklaması

#### Kaldırılanlar ❌
- Kaldırılan özellik açıklaması

#### Teknik Detaylar 🔧
- Dosya: `path/to/file.js`
- Satır: 123-456
- Açıklama: Detaylı teknik açıklama
```

---

## 📝 Güncellemeler

### [0.28.1] - 2024-11-14
**Güncelleme Türü:** Dokümantasyon

#### Eklenenler ✅
- **KOD_DOKUMANTASYONU.md:** Tüm kodların ne işe yaradığını anlatan kapsamlı dokümantasyon dosyası
- **DEGISIKLIK_GUNLUGU.md:** Her güncellemenin kaydedildiği bu dosya
- Proje yapısının tam açıklaması
- Tüm veritabanı tablolarının detaylı şema açıklaması
- Frontend bileşenlerinin işlev açıklamaları
- Backend API fonksiyonlarının dokümantasyonu
- AI servis entegrasyonu açıklaması
- Deployment bilgileri

#### Teknik Detaylar 🔧
- Dosya: `KOD_DOKUMANTASYONU.md`
- Satır: 1-800+
- Açıklama: Markdown formatında kapsamlı kod dokümantasyonu oluşturuldu. Tüm dosyaların, fonksiyonların ve özelliklerin açıklamaları eklendi.

---

### [0.28.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Kullanıcı Profil Sistemi:** Tam özellikli kullanıcı profili yönetimi
  - Avatar, bio, sosyal medya linkleri
  - Profil düzenleme sayfası
  - Kullanıcı istatistikleri
- **Kullanıcı İstatistikleri:** Detaylı aktivite takibi
  - Katılınan takım sayısı
  - Tamamlanan görev sayısı
  - Oluşturulan gönderi sayısı
  - Oluşturulan eğitim sayısı
  - Gönderilen AI mesaj sayısı
  - Son aktivite zamanı

#### Teknik Detaylar 🔧
- Dosya: `src/UserProfilePage.jsx`
- Satır: 1-700+
- Açıklama: Yeni kullanıcı profil sayfası bileşeni oluşturuldu
- Dosya: `supabase_schema_02_profiles.sql`
- Açıklama: user_profiles ve user_statistics tabloları eklendi
- Dosya: `src/api.js`
- Satır: 974-1044
- Açıklama: userProfileAPI fonksiyonları eklendi

---

### [0.27.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Takım Ayarları Sayfası:** Kapsamlı takım yönetimi
  - Takım bilgileri düzenleme
  - Logo yükleme
  - Renk teması özelleştirme (primary ve secondary color)
  - Gizlilik ayarları (public/private)
  - Takım silme özelliği
- **Takım Landing Page Editörü:** Özel takım sayfası oluşturma
  - HTML/CSS/JS editörü
  - Canlı önizleme
  - Şablon sistemi
  - Aktif/pasif durumu

#### Teknik Detaylar 🔧
- Dosya: `src/TeamSettingsPage.jsx`
- Satır: 1-600+
- Açıklama: Yeni takım ayarları sayfası bileşeni
- Dosya: `src/TeamLandingPageEditor.jsx`
- Satır: 1-300+
- Açıklama: Landing page editörü bileşeni
- Dosya: `supabase_schema_03_team_features.sql`
- Açıklama: team_landing_pages tablosu eklendi
- Dosya: `src/api.js`
- Satır: 1046-1091
- Açıklama: teamLandingPageAPI fonksiyonları eklendi

---

### [0.26.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Eğitim Sistemi:** Genel ve takıma özel eğitimler
  - Eğitim oluşturma (zengin metin editörü ile)
  - Kategori sistemi
  - Onay mekanizması (admin/team owner)
  - Beğeni ve yorum sistemi
  - Eğitim detay sayfası
  - Görsel ekleme desteği
- **Admin Sistemi:** Admin kullanıcı yönetimi
  - Admin yetkisi verme
  - Admin kontrolü

#### Teknik Detaylar 🔧
- Dosya: `src/TutorialsPage.jsx`
- Satır: 1-500+
- Açıklama: Eğitimler sayfası bileşeni
- Dosya: `src/TutorialDetailPage.jsx`
- Satır: 1-350+
- Açıklama: Eğitim detay sayfası bileşeni
- Dosya: `supabase_schema_05_tutorials.sql`
- Açıklama: Tutorial tabloları eklendi (tutorials, tutorial_categories, tutorial_likes, tutorial_comments, tutorial_images)
- Dosya: `src/api.js`
- Satır: 561-865
- Açıklama: tutorialAPI fonksiyonları eklendi
- Dosya: `src/api.js`
- Satır: 867-889
- Açıklama: adminAPI fonksiyonları eklendi

---

### [0.25.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **AI Asistan:** Çoklu model destekli AI sohbet sistemi
  - 5 farklı model desteği (Llama 3.1, 3.2, Mistral, Code Llama, Gemma 2)
  - Konuşma geçmişi kaydetme
  - Yeni konuşma oluşturma
  - Konuşma silme
  - Model seçimi
  - Markdown formatında yanıtlar
  - Kod blokları syntax highlighting
- **AI Servis:** Ollama entegrasyonu
  - Cloudflare Tunnel desteği
  - ngrok desteği (CORS proxy ile)
  - Model sağlık kontrolü
  - Streaming desteği

#### Teknik Detaylar 🔧
- Dosya: `src/AIAssistantPage.jsx`
- Satır: 1-650+
- Açıklama: AI asistan sayfası bileşeni
- Dosya: `src/aiService.js`
- Satır: 1-233
- Açıklama: AI model servisi ve API entegrasyonu
- Dosya: `supabase_schema_06_functions.sql`
- Açıklama: ai_conversations ve ai_messages tabloları eklendi
- Dosya: `src/api.js`
- Satır: 891-972
- Açıklama: aiConversationAPI fonksiyonları eklendi
- Dosya: `.env.example`
- Satır: 7-15
- Açıklama: AI yapılandırma değişkenleri eklendi

---

### [0.24.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Kanban Board:** Sürükle-bırak görev yönetimi
  - Kolon oluşturma ve yönetimi
  - Kart oluşturma ve düzenleme
  - Sürükle-bırak ile kart taşıma
  - Etiket sistemi
  - Öncelik seviyeleri (low, medium, high)
  - Görev atama
  - Bitiş tarihi takibi
  - Renk kodlaması

#### Teknik Detaylar 🔧
- Dosya: `src/TaskManagementBoard.jsx`
- Satır: 1-550+
- Açıklama: Kanban board bileşeni, HTML5 Drag & Drop API kullanımı
- Dosya: `supabase_schema_04_tasks.sql`
- Açıklama: task_columns, task_cards, task_labels, task_card_labels tabloları eklendi
- Dosya: `src/api.js`
- Satır: 1093-1267
- Açıklama: taskManagementAPI fonksiyonları eklendi

---

### [0.23.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Sosyal Feed:** Takım içi sosyal paylaşım sistemi
  - Gönderi oluşturma
  - Gönderi silme (sadece kendi gönderileri)
  - Beğeni sistemi
  - Beğeni sayısı gösterimi
  - Zaman damgası
  - Kullanıcı etiketleme

#### Teknik Detaylar 🔧
- Dosya: `src/TeamDetailPage.jsx`
- Satır: Feed sekmesi implementasyonu
- Açıklama: Sosyal feed UI ve fonksiyonları eklendi
- Dosya: `supabase_schema_03_team_features.sql`
- Açıklama: posts ve post_likes tabloları eklendi
- Dosya: `src/api.js`
- Satır: 456-559
- Açıklama: postAPI fonksiyonları eklendi

---

### [0.22.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Takvim Görünümü:** Tarih bazlı görev yönetimi
  - Aylık takvim görünümü
  - Günlük görev listesi
  - Görev ekleme
  - Görev tamamlama/iptal
  - Görev silme
  - Tarih navigasyonu (önceki/sonraki ay)

#### Teknik Detaylar 🔧
- Dosya: `src/TeamDetailPage.jsx`
- Satır: Takvim sekmesi implementasyonu
- Açıklama: Takvim UI ve görev yönetimi fonksiyonları
- Dosya: `supabase_schema_04_tasks.sql`
- Açıklama: tasks tablosu eklendi
- Dosya: `src/api.js`
- Satır: 387-454
- Açıklama: taskAPI fonksiyonları eklendi

---

### [0.21.0] - 2024-11
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Takım Detay Sayfası:** Kapsamlı takım yönetimi
  - Sekme sistemi (Feed, Takvim, Kanban, Eğitimler, Ayarlar, Landing Page)
  - Üye listesi görüntüleme
  - Üye ekleme/çıkarma (owner yetkisi)
  - Katılma istekleri yönetimi
  - Takım bilgileri görüntüleme
- **Katılma İstekleri Sistemi:** Onay bazlı üyelik
  - İstek gönderme
  - İstek onaylama/reddetme
  - İstek iptal etme
  - Pending request kontrolü

#### Teknik Detaylar 🔧
- Dosya: `src/TeamDetailPage.jsx`
- Satır: 1-1000+
- Açıklama: Yeni takım detay sayfası bileşeni
- Dosya: `supabase_schema_03_team_features.sql`
- Açıklama: join_requests tablosu eklendi
- Dosya: `src/api.js`
- Satır: 230-384
- Açıklama: Join request API fonksiyonları eklendi

---

### [0.20.0] - 2024-10
**Güncelleme Türü:** Altyapı Değişikliği

#### Eklenenler ✅
- **Supabase Entegrasyonu:** Backend-as-a-Service
  - PostgreSQL veritabanı
  - RESTful API
  - Row Level Security (RLS)
  - Realtime subscriptions
- **Veritabanı Şeması:** Modüler SQL dosyaları
  - supabase_schema_01_core.sql (users, teams, team_members)
  - supabase_schema_02_profiles.sql (user_profiles, user_statistics)
  - supabase_schema_03_team_features.sql (join_requests, posts, post_likes)
  - supabase_schema_04_tasks.sql (tasks, task_columns, task_cards)
  - supabase_schema_05_tutorials.sql (tutorials, categories, comments)
  - supabase_schema_06_functions.sql (ai_conversations, admin_users)
  - supabase_schema_07_rls.sql (güvenlik politikaları)

#### Kaldırılanlar ❌
- SQLite veritabanı
- Express.js backend sunucusu
- server/ klasörü

#### Teknik Detaylar 🔧
- Dosya: `src/supabase.js`
- Satır: 1-8
- Açıklama: Supabase client yapılandırması
- Dosya: `src/api.js`
- Satır: Tüm dosya yeniden yazıldı
- Açıklama: SQLite API çağrıları Supabase API'ye dönüştürüldü
- Dosya: `supabase_schema_*.sql`
- Açıklama: 7 modüler SQL dosyası oluşturuldu

---

### [0.19.0] - 2024-10
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Zengin Metin Editörü:** Formatlanmış içerik oluşturma
  - Bold, italic, underline
  - Başlıklar (H1, H2, H3)
  - Listeler (ordered, unordered)
  - Kod blokları
  - Linkler
  - Görsel ekleme

#### Teknik Detaylar 🔧
- Dosya: `src/RichTextEditor.jsx`
- Satır: 1-280+
- Açıklama: Yeni zengin metin editörü bileşeni

---

### [0.18.0] - 2024-10
**Güncelleme Türü:** İyileştirme

#### Eklenenler ✅
- **Responsive Tasarım:** Mobil uyumluluk
  - Mobil menü
  - Responsive grid sistem
  - Touch-friendly butonlar
  - Mobil optimizasyonlar

#### Değiştirilenenler 🔄
- TailwindCSS breakpoint'leri optimize edildi
- Buton boyutları mobil için ayarlandı
- Grid layout'lar responsive hale getirildi

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`, `src/TeamDetailPage.jsx`
- Açıklama: Responsive CSS sınıfları eklendi (sm:, md:, lg:)

---

### [0.17.0] - 2024-10
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Beta Uyarı Sistemi:** Versiyon bazlı uyarı
  - İlk açılışta beta uyarısı
  - Versiyon kontrolü
  - LocalStorage ile kayıt

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 9, 18, 49-61
- Açıklama: APP_VERSION sabiti ve beta uyarı modal'ı

---

### [0.16.0] - 2024-10
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **State Persistence:** LocalStorage ile durum kaydetme
  - Kullanıcı oturumu
  - Seçili takım
  - View mode
  - Otomatik geri yükleme

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 38-56, 90-111
- Açıklama: useEffect hook'ları ile localStorage entegrasyonu

---

### [0.15.0] - 2024-10
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Takım Arama:** Gelişmiş arama fonksiyonu
  - Takım adına göre arama
  - Takım numarasına göre arama
  - Kurucu kullanıcı adına göre arama
  - Gerçek zamanlı filtreleme

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 485-509
- Açıklama: Arama filtreleme mantığı

---

### [0.10.0 - 0.14.0] - 2024-09/10
**Güncelleme Türü:** Çeşitli

#### Eklenenler ✅
- Takım silme özelliği
- Takımdan ayrılma özelliği
- Üye yönetimi
- Form validasyonları
- Hata mesajları
- Loading state'leri

---

### [0.5.0 - 0.9.0] - 2024-09
**Güncelleme Türü:** Temel Özellikler

#### Eklenenler ✅
- Takım oluşturma
- Takıma katılma
- Takım listesi
- Kullanıcı listesi
- Modal sistemleri

---

### [0.1.0 - 0.4.0] - 2024-08/09
**Güncelleme Türü:** İlk Versiyon

#### Eklenenler ✅
- Kullanıcı kayıt sistemi
- Kullanıcı giriş sistemi
- Şifre görünürlüğü toggle
- Email validasyonu
- Temel UI tasarımı
- TailwindCSS entegrasyonu
- React + Vite kurulumu
- SQLite veritabanı (eski)
- Express.js backend (eski)

#### Teknik Detaylar 🔧
- Dosya: `package.json`
- Açıklama: İlk proje yapısı oluşturuldu
- Dosya: `src/App.jsx`
- Açıklama: İlk React bileşeni
- Dosya: `tailwind.config.js`
- Açıklama: TailwindCSS yapılandırması

---

## 📊 İstatistikler

### Toplam Güncelleme Sayısı
- **Major Updates:** 28
- **Minor Updates:** 100+
- **Bug Fixes:** 50+

### Kod Metrikleri
- **Toplam Satır:** ~15,000+
- **Dosya Sayısı:** 30+
- **Bileşen Sayısı:** 15+
- **API Endpoint:** 50+
- **Veritabanı Tablosu:** 20+

### Özellik Kategorileri
- **Kullanıcı Yönetimi:** 15%
- **Takım Yönetimi:** 25%
- **Görev Yönetimi:** 20%
- **Sosyal Özellikler:** 15%
- **Eğitim Sistemi:** 10%
- **AI Entegrasyonu:** 10%
- **Diğer:** 5%

---

## 🎯 Gelecek Güncellemeler

### Planlanmış (v0.29.0)
- [ ] Şifre hash'leme (bcrypt)
- [ ] Email doğrulama
- [ ] Şifre sıfırlama
- [ ] Gerçek zamanlı bildirimler

### Planlanmış (v0.30.0)
- [ ] Dosya yükleme sistemi
- [ ] Takım chat
- [ ] Video konferans entegrasyonu

### Planlanmış (v1.0.0)
- [ ] Mobil uygulama (React Native)
- [ ] PWA desteği
- [ ] Dark mode
- [ ] Daha fazla dil desteği

---

## 📝 Notlar

### Güncelleme Kuralları
1. Her güncelleme bu dosyaya kaydedilmelidir
2. Versiyon numarası semantic versioning'e uymalıdır (MAJOR.MINOR.PATCH)
3. Değişiklikler kategorilere ayrılmalıdır (Eklenenler, Değiştirilenenler, Düzeltilenler, Kaldırılanlar)
4. Teknik detaylar mutlaka belirtilmelidir (dosya, satır, açıklama)
5. Tarih formatı: YYYY-MM-DD

### Versiyon Numaralandırma
- **MAJOR (X.0.0):** Büyük değişiklikler, geriye uyumsuzluk
- **MINOR (0.X.0):** Yeni özellikler, geriye uyumlu
- **PATCH (0.0.X):** Hata düzeltmeleri, küçük iyileştirmeler

---

**Son Güncelleme:** 2024-11-14  
**Mevcut Versiyon:** 0.28.1  
**Toplam Güncelleme:** 28+
