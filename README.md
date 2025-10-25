# Takım Yönetimi Uygulaması

Modern ve kullanıcı dostu bir takım yönetim platformu. Kullanıcılar hesap oluşturabilir, takımlar kurabilir ve diğer takımlara katılabilir.

## 🚀 Özellikler

- ✅ **Kullanıcı Kaydı**: Kullanıcı adı, email ve şifre ile güvenli kayıt sistemi
- ✅ **Email Validasyonu**: Geçerli email adresi kontrolü
- ✅ **Kullanıcı Girişi**: Şifre ile güvenli giriş yapın
- ✅ **Şifre Görünürlüğü**: Şifrenizi göster/gizle özelliği
- ✅ **Form Validasyonu**: Kayıt ve giriş formlarında hata kontrolü
- ✅ **Takım Arama**: Takım adı, numarası veya kurucu adı ile arama yapın
- ✅ **Takım Numarası**: Her takım 1-20000 arası benzersiz numara alır
- ✅ **Takım Oluşturma**: Kendi takımınızı oluşturun ve yönetin
- ✅ **Takıma Katılma**: Diğer takımlara kolayca katılın
- ✅ **Üye Yönetimi**: Takım üyelerini görüntüleyin
- ✅ **Takım Silme**: Kendi oluşturduğunuz takımları silebilirsiniz
- ✅ **Takımdan Ayrılma**: Üye olduğunuz takımlardan ayrılabilirsiniz
- ✅ **Modern UI**: TailwindCSS ile güzel ve responsive tasarım
- ✅ **Backend API**: Node.js + Express ile RESTful API
- ✅ **SQLite Database**: Gerçek veritabanı ile kalıcı veri saklama
- ✅ **Çoklu Kullanıcı**: Farklı cihazlardan erişim ve gerçek zamanlı senkronizasyon

## 📋 Gereksinimler

- Node.js (v18 veya üzeri)
- npm veya yarn

## 🛠️ Kurulum

### Backend Kurulumu

1. Backend klasörüne gidin ve bağımlılıkları yükleyin:
```bash
cd server
npm install
```

2. Backend sunucusunu başlatın:
```bash
npm start
```

Backend `http://localhost:3001` adresinde çalışacak.

### Frontend Kurulumu

1. Ana klasöre dönün ve bağımlılıkları yükleyin:
```bash
cd ..
npm install
```

2. Frontend geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda açın:
```
http://localhost:5173
```

**ÖNEMLİ:** Uygulamanın çalışması için hem backend hem frontend sunucularının çalışıyor olması gerekir!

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
- **React 18**: Modern UI framework
- **Vite**: Hızlı build tool
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Güzel ikonlar

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **SQLite**: Embedded database
- **better-sqlite3**: SQLite driver

## 📝 Notlar

- Veriler SQLite veritabanında saklanır (`server/team-manager.db`)
- Backend sunucusu kapanırsa veriler kaybolmaz
- Şifreler plain text olarak saklanır (sadece demo amaçlı)
- Production kullanımı için şifre hash'leme eklenmeli

## 🤝 Katkıda Bulunma

Bu proje açık kaynaklıdır. İyileştirme önerilerinizi bekliyoruz!

## 📄 Lisans

MIT License
