# 📝 Güncelleme Rehberi

Bu rehber, DashFRC projesinde yaptığınız her güncellemeyi nasıl kaydedeceğinizi açıklar.

---

## 🎯 Neden Güncelleme Kaydı Tutmalıyız?

1. **Takip Edilebilirlik:** Hangi özelliklerin ne zaman eklendiğini bilmek
2. **Hata Ayıklama:** Bir hata oluştuğunda hangi güncellemeden kaynaklandığını bulmak
3. **Dokümantasyon:** Projenin gelişim sürecini belgelemek
4. **Ekip İletişimi:** Diğer geliştiricilere yapılan değişiklikleri bildirmek
5. **Versiyon Yönetimi:** Semantic versioning ile düzenli sürüm takibi

---

## 📋 Güncelleme Adımları

### 1. Değişikliği Yapın
Önce kodunuzu yazın ve test edin.

### 2. Versiyon Numarasını Güncelleyin

#### package.json
```json
{
  "version": "0.28.2"  // Yeni versiyon
}
```

#### App.jsx
```javascript
const APP_VERSION = '0.28.2'  // Yeni versiyon
```

### 3. DEGISIKLIK_GUNLUGU.md Dosyasını Güncelleyin

Dosyanın en üstüne yeni güncellemeyi ekleyin:

```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** [Özellik / Düzeltme / İyileştirme / Güvenlik]

#### Eklenenler ✅
- Yeni özellik 1
- Yeni özellik 2

#### Değiştirilenenler 🔄
- Değiştirilen özellik 1

#### Düzeltilenler 🐛
- Düzeltilen hata 1

#### Kaldırılanlar ❌
- Kaldırılan özellik 1

#### Teknik Detaylar 🔧
- Dosya: `src/Component.jsx`
- Satır: 123-456
- Açıklama: Detaylı açıklama
```

### 4. KOD_DOKUMANTASYONU.md Dosyasını Güncelleyin

Eğer yeni bir özellik eklediyseniz, ilgili bölümü güncelleyin:

```markdown
## 🎨 Frontend Bileşenleri

### 10. YeniComponent.jsx
**Amaç:** Bileşenin amacı  
**Özellikler:**
- Özellik 1
- Özellik 2
```

### 5. Git Commit Mesajı Yazın

```bash
git add .
git commit -m "v0.28.2: Yeni özellik eklendi

- Özellik 1 eklendi
- Hata düzeltildi
- Performans iyileştirmesi

Dosyalar:
- src/Component.jsx
- src/api.js
"
```

---

## 🔢 Versiyon Numaralandırma Kuralları

### Semantic Versioning (MAJOR.MINOR.PATCH)

#### MAJOR (X.0.0)
**Ne zaman kullanılır:**
- Geriye uyumsuz değişiklikler
- Büyük yeniden yapılandırma
- API değişiklikleri

**Örnek:**
```
1.0.0 -> 2.0.0
- Supabase'den Firebase'e geçiş
- Tüm API endpoint'leri değişti
```

#### MINOR (0.X.0)
**Ne zaman kullanılır:**
- Yeni özellikler
- Geriye uyumlu değişiklikler
- Yeni bileşenler

**Örnek:**
```
0.28.0 -> 0.29.0
- Yeni chat sistemi eklendi
- Dosya yükleme özelliği eklendi
```

#### PATCH (0.0.X)
**Ne zaman kullanılır:**
- Hata düzeltmeleri
- Küçük iyileştirmeler
- Performans optimizasyonları

**Örnek:**
```
0.28.1 -> 0.28.2
- Login hatası düzeltildi
- Buton rengi değiştirildi
```

---

## 📝 Güncelleme Türleri

### 1. Özellik (Feature)
Yeni bir özellik eklendiğinde

**Örnek:**
```markdown
### [0.29.0] - 2024-11-15
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Chat Sistemi:** Gerçek zamanlı mesajlaşma
  - Özel mesajlar
  - Grup sohbetleri
  - Dosya paylaşımı
```

### 2. Düzeltme (Bug Fix)
Bir hata düzeltildiğinde

**Örnek:**
```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** Düzeltme

#### Düzeltilenler 🐛
- Login sayfasında şifre görünürlük butonu çalışmıyordu
- Takım listesi yüklenirken hata oluşuyordu
```

### 3. İyileştirme (Enhancement)
Mevcut bir özellik iyileştirildiğinde

**Örnek:**
```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** İyileştirme

#### Değiştirilenenler 🔄
- Takım listesi yükleme hızı 2x arttırıldı
- UI tasarımı modernleştirildi
- Responsive tasarım iyileştirildi
```

### 4. Güvenlik (Security)
Güvenlik ile ilgili bir değişiklik yapıldığında

**Örnek:**
```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** Güvenlik

#### Değiştirilenenler 🔄
- Şifreler artık bcrypt ile hash'leniyor
- XSS koruması eklendi
- CSRF token sistemi eklendi
```

---

## 🛠️ Teknik Detaylar Nasıl Yazılır?

### Dosya Yolu
Tam dosya yolunu belirtin:
```markdown
- Dosya: `src/components/TeamDetailPage.jsx`
```

### Satır Numaraları
Değişiklik yapılan satırları belirtin:
```markdown
- Satır: 123-456
```

### Açıklama
Ne yapıldığını detaylı açıklayın:
```markdown
- Açıklama: handleLogin fonksiyonuna email validasyonu eklendi. 
  Artık kullanıcılar sadece geçerli email formatıyla giriş yapabilir.
```

### Tam Örnek
```markdown
#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 152-176
- Açıklama: handleLogin fonksiyonuna email validasyonu eklendi. 
  Regex pattern ile email formatı kontrol ediliyor.
  
- Dosya: `src/api.js`
- Satır: 28-45
- Açıklama: userAPI.login fonksiyonuna email kontrolü eklendi.
  Backend'de de email validasyonu yapılıyor.
```

---

## 📊 Güncelleme Şablonları

### Yeni Özellik Şablonu
```markdown
### [0.X.0] - YYYY-MM-DD
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Özellik Adı:** Kısa açıklama
  - Alt özellik 1
  - Alt özellik 2
  - Alt özellik 3

#### Teknik Detaylar 🔧
- Dosya: `path/to/file.jsx`
- Satır: 1-100
- Açıklama: Detaylı teknik açıklama

- Dosya: `path/to/schema.sql`
- Açıklama: Yeni tablo eklendi

- Dosya: `path/to/api.js`
- Satır: 200-250
- Açıklama: Yeni API fonksiyonları
```

### Hata Düzeltme Şablonu
```markdown
### [0.0.X] - YYYY-MM-DD
**Güncelleme Türü:** Düzeltme

#### Düzeltilenler 🐛
- Hata açıklaması 1
- Hata açıklaması 2

#### Teknik Detaylar 🔧
- Dosya: `path/to/file.jsx`
- Satır: 123
- Açıklama: Null check eklendi
```

### İyileştirme Şablonu
```markdown
### [0.0.X] - YYYY-MM-DD
**Güncelleme Türü:** İyileştirme

#### Değiştirilenenler 🔄
- İyileştirme 1
- İyileştirme 2

#### Teknik Detaylar 🔧
- Dosya: `path/to/file.jsx`
- Satır: 50-100
- Açıklama: Performans optimizasyonu
```

---

## ✅ Kontrol Listesi

Her güncelleme yaptığınızda bu listeyi kontrol edin:

- [ ] Kod değişikliği yapıldı ve test edildi
- [ ] `package.json` versiyon numarası güncellendi
- [ ] `App.jsx` APP_VERSION sabiti güncellendi
- [ ] `DEGISIKLIK_GUNLUGU.md` güncellendi
- [ ] `KOD_DOKUMANTASYONU.md` güncellendi (gerekirse)
- [ ] Git commit mesajı yazıldı
- [ ] Değişiklikler push edildi

---

## 🎨 Emoji Kullanımı

Güncellemelerde kullanılacak emojiler:

- ✅ **Eklenenler:** Yeni özellikler
- 🔄 **Değiştirilenenler:** Mevcut özelliklerde değişiklikler
- 🐛 **Düzeltilenler:** Hata düzeltmeleri
- ❌ **Kaldırılanlar:** Kaldırılan özellikler
- 🔧 **Teknik Detaylar:** Teknik açıklamalar
- 🔒 **Güvenlik:** Güvenlik güncellemeleri
- ⚡ **Performans:** Performans iyileştirmeleri
- 📝 **Dokümantasyon:** Dokümantasyon güncellemeleri
- 🎨 **UI/UX:** Tasarım değişiklikleri

---

## 📚 Örnek Güncelleme Senaryoları

### Senaryo 1: Yeni Özellik Ekleme

**Durum:** Chat sistemi ekliyorsunuz

**Adımlar:**
1. Chat bileşenini oluşturun: `src/ChatPage.jsx`
2. API fonksiyonlarını ekleyin: `src/api.js`
3. Veritabanı tablosunu oluşturun: `supabase_schema_08_chat.sql`
4. Versiyon numarasını güncelleyin: `0.28.1` -> `0.29.0` (MINOR)
5. DEGISIKLIK_GUNLUGU.md'ye ekleyin:

```markdown
### [0.29.0] - 2024-11-15
**Güncelleme Türü:** Özellik

#### Eklenenler ✅
- **Chat Sistemi:** Gerçek zamanlı mesajlaşma
  - Özel mesajlar
  - Grup sohbetleri
  - Dosya paylaşımı
  - Online/offline durumu
  - Yazıyor göstergesi

#### Teknik Detaylar 🔧
- Dosya: `src/ChatPage.jsx`
- Satır: 1-500
- Açıklama: Yeni chat sayfası bileşeni oluşturuldu

- Dosya: `supabase_schema_08_chat.sql`
- Açıklama: messages, conversations, message_reads tabloları eklendi

- Dosya: `src/api.js`
- Satır: 1268-1400
- Açıklama: chatAPI fonksiyonları eklendi
```

### Senaryo 2: Hata Düzeltme

**Durum:** Login sayfasında şifre görünürlük butonu çalışmıyor

**Adımlar:**
1. Hatayı düzeltin: `src/App.jsx` satır 785
2. Versiyon numarasını güncelleyin: `0.28.1` -> `0.28.2` (PATCH)
3. DEGISIKLIK_GUNLUGU.md'ye ekleyin:

```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** Düzeltme

#### Düzeltilenler 🐛
- Login sayfasında şifre görünürlük butonu çalışmıyordu
  - onClick handler düzeltildi
  - State güncellemesi düzeltildi

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 785
- Açıklama: setShowLoginPassword state güncellemesi düzeltildi
```

### Senaryo 3: Performans İyileştirme

**Durum:** Takım listesi yavaş yükleniyor

**Adımlar:**
1. Optimizasyon yapın: `src/App.jsx` ve `src/api.js`
2. Versiyon numarasını güncelleyin: `0.28.1` -> `0.28.2` (PATCH)
3. DEGISIKLIK_GUNLUGU.md'ye ekleyin:

```markdown
### [0.28.2] - 2024-11-15
**Güncelleme Türü:** İyileştirme

#### Değiştirilenenler 🔄
- Takım listesi yükleme performansı iyileştirildi
  - Pagination eklendi
  - Lazy loading uygulandı
  - Cache mekanizması eklendi
  - Yükleme hızı 3x arttı

#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 63-88
- Açıklama: loadData fonksiyonuna pagination eklendi

- Dosya: `src/api.js`
- Satır: 102-128
- Açıklama: teamAPI.getAll fonksiyonuna limit ve offset parametreleri eklendi
```

---

## 🚀 İpuçları

### 1. Küçük ve Sık Commit'ler
Her özellik için ayrı commit yapın:
```bash
git commit -m "feat: Chat sistemi eklendi"
git commit -m "fix: Login hatası düzeltildi"
git commit -m "perf: Takım listesi optimizasyonu"
```

### 2. Anlamlı Commit Mesajları
Conventional Commits formatını kullanın:
```
feat: Yeni özellik
fix: Hata düzeltme
perf: Performans iyileştirme
docs: Dokümantasyon
style: Kod formatı
refactor: Kod yeniden yapılandırma
test: Test ekleme
chore: Diğer değişiklikler
```

### 3. Detaylı Açıklamalar
Sadece "güncelleme yapıldı" yazmayın, ne yapıldığını açıklayın:

❌ **Kötü:**
```markdown
- Kod güncellendi
```

✅ **İyi:**
```markdown
- Login fonksiyonuna email validasyonu eklendi. 
  Regex pattern ile email formatı kontrol ediliyor.
  Geçersiz email girildiğinde hata mesajı gösteriliyor.
```

### 4. Teknik Detayları Unutmayın
Her zaman dosya yolu ve satır numaralarını belirtin:

```markdown
#### Teknik Detaylar 🔧
- Dosya: `src/App.jsx`
- Satır: 152-176
- Açıklama: ...
```

---

## 📞 Yardım

Eğer güncelleme kaydı konusunda sorularınız varsa:

1. Bu rehberi tekrar okuyun
2. Önceki güncellemelere bakın (DEGISIKLIK_GUNLUGU.md)
3. Kod dokümantasyonunu inceleyin (KOD_DOKUMANTASYONU.md)

---

**Son Güncelleme:** 2024-11-14  
**Versiyon:** 1.0.0  
**Yazar:** DashFRC Team
