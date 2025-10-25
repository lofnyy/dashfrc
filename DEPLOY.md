# 🚀 DashFRC - Netlify'de Yayınlama Rehberi

## Adım 1: GitHub'a Yükle

1. **GitHub hesabınıza giriş yapın** (yoksa oluşturun: https://github.com)

2. **Yeni repository oluşturun:**
   - GitHub'da sağ üstteki "+" butonuna tıklayın
   - "New repository" seçin
   - Repository adı: `dashfrc`
   - Public veya Private seçin
   - "Create repository" butonuna tıklayın

3. **Projeyi GitHub'a yükleyin:**

```bash
# Proje klasörüne gidin
cd d:\dashfrc

# Git başlatın (eğer başlatılmamışsa)
git init

# Tüm dosyaları ekleyin
git add .

# İlk commit
git commit -m "Initial commit - DashFRC"

# GitHub repository'nizi bağlayın (YOUR-USERNAME yerine kendi kullanıcı adınızı yazın)
git remote add origin https://github.com/YOUR-USERNAME/dashfrc.git

# Main branch'e push edin
git branch -M main
git push -u origin main
```

## Adım 2: Netlify'de Yayınla

### Yöntem 1: Netlify Web Arayüzü (Önerilen)

1. **Netlify'a giriş yapın:** https://app.netlify.com
   - GitHub hesabınızla giriş yapabilirsiniz

2. **"Add new site" > "Import an existing project"** butonuna tıklayın

3. **GitHub'ı seçin** ve repository'nizi bulun (`dashfrc`)

4. **Build ayarlarını yapın:**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Functions directory:** `netlify/functions`

5. **Environment variables ekleyin** (gerekirse):
   - `NODE_VERSION` = `18`

6. **"Deploy site"** butonuna tıklayın

7. **Deployment tamamlanınca:**
   - Size otomatik bir URL verilecek (örn: `https://your-site-name.netlify.app`)
   - İsterseniz özel domain ekleyebilirsiniz

### Yöntem 2: Netlify CLI

```bash
# Netlify CLI'yi yükleyin
npm install -g netlify-cli

# Netlify'a giriş yapın
netlify login

# Projeyi deploy edin
netlify deploy --prod
```

## Adım 3: Site Ayarları

### Özel Domain Ekleme (İsteğe Bağlı)

1. Netlify dashboard'da sitenize gidin
2. "Domain settings" > "Add custom domain"
3. Domain adınızı girin ve DNS ayarlarını yapın

### Environment Variables (Gerekirse)

1. Site settings > Build & deploy > Environment
2. Gerekli değişkenleri ekleyin

## 🎉 Tebrikler!

Siteniz artık canlıda! URL'nizi paylaşabilirsiniz.

## 📝 Güncelleme Yapmak

Her kod değişikliğinde:

```bash
git add .
git commit -m "Açıklama"
git push
```

Netlify otomatik olarak yeni versiyonu deploy edecek!

## ⚠️ Önemli Notlar

1. **Database:** Netlify Functions `/tmp` klasöründe SQLite kullanır. Bu geçici bir depolama alanıdır. Kalıcı veri için:
   - Supabase (ücretsiz PostgreSQL)
   - PlanetScale (ücretsiz MySQL)
   - MongoDB Atlas (ücretsiz)
   gibi servislere geçebilirsiniz.

2. **Soğuk Başlatma:** İlk istek biraz yavaş olabilir (serverless functions)

3. **Limitler:** Netlify ücretsiz planında:
   - 100GB bandwidth/ay
   - 300 build dakikası/ay
   - 125,000 serverless function çağrısı/ay

## 🔧 Sorun Giderme

### Build hatası alıyorsanız:
- `package.json` dosyasındaki bağımlılıkları kontrol edin
- Netlify build loglarını inceleyin

### API çalışmıyorsa:
- Browser console'da hataları kontrol edin
- Netlify Functions loglarını inceleyin
- API URL'nin doğru olduğundan emin olun

## 📚 Faydalı Linkler

- Netlify Docs: https://docs.netlify.com
- Netlify Functions: https://docs.netlify.com/functions/overview/
- GitHub Docs: https://docs.github.com
