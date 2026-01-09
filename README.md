# DashFRC - FRC Takım Yönetim Platformu

Modern ve kullanıcı dostu bir FRC takım yönetim ve işbirliği platformu. Kullanıcılar hesap oluşturabilir, takımlar kurabilir, görev yönetimi yapabilir, sosyal paylaşımlar yapabilir ve AI asistanı ile etkileşime geçebilir.

**Versiyon:** 0.28.2

## 🚀 Özellikler

- ✅ **Kullanıcı Kaydı**: Kullanıcı adı, email ve şifre ile güvenli kayıt sistemi
- ✅ **Email Validasyonu**: Geçerli email adresi kontrolü
- ✅ **Kullanıcı Girişi**: Şifre ile güvenli giriş yapın
- ✅ **Şifre Görünürlüğü**: Şifrenizi göster/gizle özelliği
- ✅ **Form Validasyonu**: Kayıt ve giriş formlarında hata kontrolü
- ✅ **Takım Arama**: Takım adı, numarası veya kurucu adı ile arama yapın
- ✅ **Takım Numarası**: Her takım 1-20000 arası benzersiz numara alır
- ✅ **Takım Oluşturma**: Kendi takımınızı oluşturun ve yönetin
- ✅ **Takıma Katılma**: Katılma istekleri sistemi ile onay bazlı üyelik
- ✅ **Üye Yönetimi**: Takım üyelerini görüntüleyin ve yönetin
- ✅ **Görev Yönetimi**: Takvim ve Kanban board ile görev takibi
- ✅ **Sosyal Feed**: Takım içi paylaşımlar ve beğeni sistemi
- ✅ **Eğitim Sistemi**: Genel ve takıma özel eğitim içerikleri
- ✅ **AI Asistanı**: Çoklu model destekli yapay zeka asistanı
- ✅ **Kullanıcı Profilleri**: Detaylı profil ve istatistikler
- ✅ **Landing Page**: Özel takım sayfası oluşturma
- ✅ **Modern UI**: TailwindCSS ile responsive tasarım
- ✅ **Supabase Backend**: PostgreSQL veritabanı ve RESTful API
- ✅ **Gerçek Zamanlı**: Supabase realtime ile canlı güncellemeler
- ✅ **Şifre Sıfırlama**: Email doğrulama ile güvenli şifre sıfırlama (Resend API)
- ✅ **Oyunlar**: FRC Trivia ve Reaksiyon Testi mini oyunları

## 📋 Gereksinimler

- Node.js (v18 veya üzeri)
- npm veya yarn
- Supabase hesabı (ücretsiz)
- Ollama (AI özelliği için, opsiyonel)

## 🛠️ Hızlı Kurulum

1. **Bağımlılıkları yükleyin:**
```bash
npm install
```

2. **Environment variables ayarlayın:**
```bash
cp .env.example .env
# .env dosyasını düzenleyip Supabase bilgilerinizi ekleyin
# Şifre sıfırlama için Resend API anahtarını ekleyin (VITE_RESEND_API_KEY)
```

3. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

4. **Tarayıcınızda açın:**
```
dashfrc.netlify.app
```

**Detaylı kurulum için:** [BASLANGIC_REHBERI.md](BASLANGIC_REHBERI.md) dosyasına bakın.

## 📦 Üretim İçin Derleme

```bash
npm run build
```

Derlenmiş dosyalar `dist` klasöründe oluşturulacaktır.

## 🎯 Kullanım

1. **Kayıt Olun**: Sağ üstteki "Kayıt Ol" butonuna tıklayın
   - Kullanıcı adı girin (benzersiz olmalı)
   - Email adresinizi girin (benzersiz ve geçerli olmalı)
   - Şifre oluşturun (en az 4 karakter)
   - Şifrenizi tekrar girin
2. **Giriş Yapın**: Kayıt olduktan sonra veya "Giriş Yap" butonuyla
   - Kullanıcı adınızı girin
   - Şifrenizi girin
3. **Takım Arayın**: Arama çubuğunu kullanarak takımları arayın
   - Takım adına göre arama
   - Takım numarasına göre arama
   - Kurucu kullanıcı adına göre arama
4. **Takım Oluşturun**: "Yeni Takım Oluştur" butonuna tıklayın
   - Takım adı girin
   - Takım numarası girin (1-20000 arası, benzersiz olmalı)
   - İsteğe bağlı açıklama ekleyin
5. **Takıma Katılın**: Herhangi bir takımın "Takıma Katıl" butonuna tıklayın
6. **Takımı Yönetin**: Kendi oluşturduğunuz takımları silebilirsiniz
7. **Takımdan Ayrılın**: Üye olduğunuz takımlardan "Takımdan Ayrıl" ile ayrılabilirsiniz

## 🎨 Teknolojiler

### Frontend
- **React 18.2.0** - Modern UI framework
- **Vite 5.0.8** - Hızlı build tool
- **TailwindCSS 3.3.6** - Utility-first CSS framework
- **Lucide React 0.294.0** - İkon kütüphanesi

### Backend
- **Supabase** - Backend-as-a-Service
  - PostgreSQL veritabanı
  - Row Level Security (RLS)
  - RESTful API
  - Realtime subscriptions
- **@supabase/supabase-js 2.39.0** - Supabase client

### AI Integration
- **Ollama** - Yerel AI model sunucusu
- **Llama 3.1, 3.2, Mistral, Code Llama, Gemma 2** - Desteklenen modeller

## 📚 Dokümantasyon

### 🧠 Memory Bank (Proje Hafızası)
**Yeni!** Proje sürekliliği ve hızlı başlangıç için Memory Bank sistemi:

- **[memory-bank/README.md](memory-bank/README.md)** - Memory Bank sistemi rehberi
- **[memory-bank/QUICK_REFERENCE.md](memory-bank/QUICK_REFERENCE.md)** - Hızlı referans
- **[memory-bank/projectbrief.md](memory-bank/projectbrief.md)** - Proje özeti
- **[memory-bank/progress.md](memory-bank/progress.md)** - Güncel durum

### 📖 Türkçe Dokümantasyon
Proje hakkında detaylı bilgi için aşağıdaki dokümantasyon dosyalarına göz atın:

- **[KOD_DOKUMANTASYONU.md](KOD_DOKUMANTASYONU.md)** - Tüm kodların ne işe yaradığını açıklar
- **[DEGISIKLIK_GUNLUGU.md](DEGISIKLIK_GUNLUGU.md)** - Her güncellemenin kaydı
- **[GUNCELLEME_REHBERI.md](GUNCELLEME_REHBERI.md)** - Nasıl güncelleme kaydı yapılır
- **[DOKUMANTASYON_README.md](DOKUMANTASYON_README.md)** - Dokümantasyon rehberi
- **[BASLANGIC_REHBERI.md](BASLANGIC_REHBERI.md)** - Detaylı kurulum rehberi
- **[HIZLI_BASLANGIC.md](HIZLI_BASLANGIC.md)** - Hızlı başlangıç
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Supabase kurulum

## 📝 Notlar

- Veriler Supabase PostgreSQL veritabanında saklanır
- Row Level Security (RLS) ile güvenlik sağlanır
- ⚠️ Şifreler plain text olarak saklanıyor (demo amaçlı)
- 🔒 Production için bcrypt veya Supabase Auth kullanılmalı

## 🤝 Katkıda Bulunma

Bu proje açık kaynaklıdır. Katkıda bulunmak için:

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

**Önemli:** Her değişiklikten sonra [GUNCELLEME_REHBERI.md](GUNCELLEME_REHBERI.md) dosyasına göre güncelleme kaydı yapın.

## 📄 Lisans

MIT License

---

**Versiyon:** 0.28.2  
**Son Güncelleme:** 2024-12-28  
**Geliştirici:** DashFRC Team
