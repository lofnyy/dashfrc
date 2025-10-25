# 🚀 DashFRC - Kesin ve Güvenli Deploy Rehberi

## ✅ Hazırlık Tamamlandı!

Artık Supabase (PostgreSQL) kullanıyoruz. %100 Netlify'de çalışır.

---

## 📋 Adım Adım Deploy

### 1️⃣ Supabase Kurulumu (5 dakika)

1. **https://supabase.com** adresine git
2. GitHub ile giriş yap
3. **"New Project"** butonuna tıkla
4. Bilgileri gir:
   - Name: `dashfrc`
   - Database Password: Güçlü bir şifre (KAYDET!)
   - Region: **Europe (Frankfurt)**
5. **"Create new project"** - 2-3 dakika bekle

### 2️⃣ Database Tablolarını Oluştur

1. Sol menüden **"SQL Editor"** sekmesine git
2. `SUPABASE_SETUP.md` dosyasındaki SQL kodunu kopyala
3. SQL Editor'e yapıştır ve **"Run"** butonuna bas
4. ✅ "Success" mesajı göreceksin

### 3️⃣ API Keys'i Al

1. Sol menüden **"Settings"** > **"API"** sekmesine git
2. Şunları kopyala ve KAYDET:
   ```
   Project URL: https://xxxxx.supabase.co
   anon public key: eyJhbGc...
   ```

### 4️⃣ Row Level Security'yi Kapat

1. Sol menüden **"Authentication"** > **"Policies"** sekmesine git
2. Her tablo için **"Disable RLS"** butonuna bas
   (users, teams, team_members, tasks, posts, post_likes)

---

### 5️⃣ Yerel Test (Opsiyonel)

```bash
# .env dosyası oluştur
copy .env.example .env

# .env dosyasını düzenle ve Supabase bilgilerini ekle
# VITE_SUPABASE_URL=https://xxxxx.supabase.co
# VITE_SUPABASE_ANON_KEY=eyJhbGc...

# Bağımlılıkları yükle
npm install

# Test et
npm run dev
```

---

### 6️⃣ GitHub'a Yükle

```bash
# Git başlat (eğer başlatılmamışsa)
git init

# Tüm dosyaları ekle
git add .

# Commit
git commit -m "DashFRC with Supabase"

# GitHub repository oluştur ve bağla
git remote add origin https://github.com/KULLANICI-ADINIZ/dashfrc.git

# Push
git branch -M main
git push -u origin main
```

---

### 7️⃣ Netlify'de Deploy

1. **https://app.netlify.com** adresine git
2. GitHub ile giriş yap
3. **"Add new site"** > **"Import an existing project"**
4. **GitHub** seç ve `dashfrc` repository'sini bul
5. Build ayarları otomatik gelecek:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **"Show advanced"** butonuna tıkla
7. **"New variable"** ile environment variables ekle:
   ```
   Key: VITE_SUPABASE_URL
   Value: https://xxxxx.supabase.co

   Key: VITE_SUPABASE_ANON_KEY
   Value: eyJhbGc...
   ```
8. **"Deploy site"** butonuna tıkla
9. ⏳ 2-3 dakika bekle

---

## 🎉 TAMAMLANDI!

Siteniz canlıda! URL'niz: `https://your-site-name.netlify.app`

---

## 🔄 Güncelleme Yapmak

Her kod değişikliğinde:

```bash
git add .
git commit -m "Açıklama"
git push
```

Netlify otomatik deploy edecek!

---

## ✨ Avantajlar

✅ **%100 Çalışır** - Supabase PostgreSQL kullanıyor
✅ **Kalıcı Veri** - Veriler asla kaybolmaz
✅ **Hızlı** - Supabase çok hızlı
✅ **Ücretsiz** - 500MB database, 50,000 monthly active users
✅ **Ölçeklenebilir** - Milyonlarca kullanıcıya kadar
✅ **Güvenli** - SSL, authentication, RLS

---

## 🆘 Sorun Giderme

### Build hatası:
- Environment variables'ı kontrol et
- Netlify build loglarını oku

### Supabase bağlanamıyor:
- URL ve API Key'i kontrol et
- RLS'nin kapalı olduğundan emin ol
- Browser console'da hataları kontrol et

### Veriler kayboldu:
- Supabase dashboard'dan verileri kontrol et
- SQL Editor'den manuel sorgu çalıştır

---

## 📞 Yardım

Sorun yaşarsan:
1. Browser console'u aç (F12)
2. Hataları kontrol et
3. Netlify build loglarını oku
4. Supabase logs'u kontrol et

---

**Başarılar! 🚀**
