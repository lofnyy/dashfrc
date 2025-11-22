# 📚 DashFRC Dokümantasyon Rehberi

Bu dosya, DashFRC projesindeki tüm dokümantasyon dosyalarını ve kullanım amaçlarını açıklar.

---

## 📁 Dokümantasyon Dosyaları

### 1. 📖 KOD_DOKUMANTASYONU.md
**Amaç:** Tüm kodların ne işe yaradığını detaylı olarak açıklar

**İçerik:**
- Proje genel bakış
- Teknoloji stack
- Dosya yapısı
- Veritabanı şeması (tüm tablolar)
- Frontend bileşenleri (her bileşenin açıklaması)
- Backend API (tüm API fonksiyonları)
- AI servis entegrasyonu
- Deployment bilgileri
- Güncelleme geçmişi

**Ne Zaman Kullanılır:**
- Yeni bir geliştirici projeye katıldığında
- Bir özelliğin nasıl çalıştığını anlamak istediğinizde
- API fonksiyonlarını aramak istediğinizde
- Veritabanı şemasını görmek istediğinizde

**Güncelleme Zamanı:**
- Yeni bir bileşen eklendiğinde
- Yeni bir API fonksiyonu eklendiğinde
- Yeni bir veritabanı tablosu eklendiğinde
- Teknoloji stack değiştiğinde

---

### 2. 📋 DEGISIKLIK_GUNLUGU.md
**Amaç:** Her güncellemenin kronolojik kaydını tutar

**İçerik:**
- Versiyon bazlı güncelleme kayıtları
- Eklenen özellikler
- Değiştirilen özellikler
- Düzeltilen hatalar
- Kaldırılan özellikler
- Teknik detaylar (dosya, satır, açıklama)
- İstatistikler
- Gelecek güncellemeler

**Ne Zaman Kullanılır:**
- Hangi özelliğin ne zaman eklendiğini öğrenmek için
- Bir hatanın hangi güncellemeden kaynaklandığını bulmak için
- Projenin gelişim sürecini görmek için
- Versiyon notları hazırlamak için

**Güncelleme Zamanı:**
- Her kod değişikliğinden sonra
- Her yeni özellik eklendiğinde
- Her hata düzeltildiğinde
- Her iyileştirme yapıldığında

---

### 3. 📝 GUNCELLEME_REHBERI.md
**Amaç:** Nasıl güncelleme kaydı tutulacağını öğretir

**İçerik:**
- Güncelleme adımları
- Versiyon numaralandırma kuralları
- Güncelleme türleri (Özellik, Düzeltme, İyileştirme, Güvenlik)
- Teknik detaylar nasıl yazılır
- Güncelleme şablonları
- Kontrol listesi
- Örnek senaryolar
- İpuçları

**Ne Zaman Kullanılır:**
- İlk defa güncelleme kaydı yapacağınızda
- Versiyon numarasını nasıl artıracağınızı bilmediğinizde
- Güncelleme formatını unuttuğunuzda
- Yeni bir geliştirici eğitilirken

**Güncelleme Zamanı:**
- Güncelleme süreci değiştiğinde
- Yeni şablonlar eklendiğinde
- Yeni kurallar belirlendiğinde

---

### 4. 📘 PROJE_DOKUMANTASYONU.md
**Amaç:** Projenin genel dokümantasyonu (mevcut dosya)

**İçerik:**
- Proje tanıtımı
- Kurulum adımları
- Kullanım kılavuzu
- Özellikler
- Katkıda bulunma rehberi

**Ne Zaman Kullanılır:**
- Projeyi ilk defa kurarken
- Genel bilgi almak için
- Katkıda bulunmak istediğinizde

---

### 5. 🚀 BASLANGIC_REHBERI.md
**Amaç:** Yeni başlayanlar için detaylı rehber (mevcut dosya)

**İçerik:**
- Adım adım kurulum
- Supabase kurulumu
- AI model kurulumu
- İlk kullanım
- Sorun giderme

**Ne Zaman Kullanılır:**
- Projeyi ilk defa kurduğunuzda
- Supabase'i yapılandırırken
- AI modelini kurarken

---

### 6. ⚡ HIZLI_BASLANGIC.md
**Amaç:** Hızlı kurulum rehberi (mevcut dosya)

**İçerik:**
- Kısa kurulum adımları
- Temel komutlar
- Hızlı başlangıç

**Ne Zaman Kullanılır:**
- Deneyimli geliştiriciler için
- Hızlı kurulum yapmak istediğinizde

---

### 7. 🗄️ SUPABASE_SETUP.md
**Amaç:** Supabase kurulum rehberi (mevcut dosya)

**İçerik:**
- Supabase hesap oluşturma
- Proje kurulumu
- Veritabanı şeması yükleme
- API anahtarları

**Ne Zaman Kullanılır:**
- Supabase'i ilk defa kullanırken
- Yeni bir Supabase projesi oluştururken

---

## 🔄 Dokümantasyon İş Akışı

### Yeni Özellik Eklerken

```
1. Kodu Yaz
   ↓
2. Test Et
   ↓
3. Versiyon Numarasını Güncelle
   ↓
4. DEGISIKLIK_GUNLUGU.md Güncelle
   ↓
5. KOD_DOKUMANTASYONU.md Güncelle (gerekirse)
   ↓
6. Git Commit
   ↓
7. Push
```

### Hata Düzeltirken

```
1. Hatayı Düzelt
   ↓
2. Test Et
   ↓
3. Versiyon Numarasını Güncelle (PATCH)
   ↓
4. DEGISIKLIK_GUNLUGU.md Güncelle
   ↓
5. Git Commit
   ↓
6. Push
```

---

## 📊 Dosya Kullanım Sıklığı

| Dosya | Okuma Sıklığı | Güncelleme Sıklığı |
|-------|---------------|-------------------|
| KOD_DOKUMANTASYONU.md | Sık | Orta |
| DEGISIKLIK_GUNLUGU.md | Çok Sık | Çok Sık |
| GUNCELLEME_REHBERI.md | Orta | Nadir |
| PROJE_DOKUMANTASYONU.md | Sık | Nadir |
| BASLANGIC_REHBERI.md | Sık | Nadir |
| HIZLI_BASLANGIC.md | Orta | Nadir |
| SUPABASE_SETUP.md | Orta | Nadir |

---

## ✅ Dokümantasyon Kontrol Listesi

Her güncelleme sonrası kontrol edin:

### Kod Değişikliği Sonrası
- [ ] DEGISIKLIK_GUNLUGU.md güncellendi mi?
- [ ] Versiyon numarası artırıldı mı?
- [ ] Git commit mesajı yazıldı mı?

### Yeni Özellik Sonrası
- [ ] KOD_DOKUMANTASYONU.md'ye eklendi mi?
- [ ] DEGISIKLIK_GUNLUGU.md'ye eklendi mi?
- [ ] Teknik detaylar yazıldı mı?

### Yeni Bileşen Sonrası
- [ ] KOD_DOKUMANTASYONU.md'de bileşen açıklaması var mı?
- [ ] Dosya yapısı güncellendi mi?

### Yeni API Fonksiyonu Sonrası
- [ ] KOD_DOKUMANTASYONU.md'de API açıklaması var mı?
- [ ] Parametre ve dönüş değerleri belirtildi mi?

### Yeni Veritabanı Tablosu Sonrası
- [ ] KOD_DOKUMANTASYONU.md'de tablo şeması var mı?
- [ ] Tablo ilişkileri açıklandı mı?

---

## 🎯 Dokümantasyon Standartları

### Markdown Formatı
```markdown
# Başlık 1
## Başlık 2
### Başlık 3

**Kalın metin**
*İtalik metin*

- Liste öğesi 1
- Liste öğesi 2

1. Numaralı liste 1
2. Numaralı liste 2

`kod`

```javascript
// Kod bloğu
```

[Link](url)
```

### Emoji Kullanımı
```markdown
📚 Dokümantasyon
🔧 Teknik
✅ Tamamlandı
🐛 Hata
🔄 Güncelleme
📝 Not
⚠️ Uyarı
💡 İpucu
🚀 Özellik
```

### Kod Blokları
```markdown
```javascript
// JavaScript kodu
const example = 'kod'
```

```sql
-- SQL kodu
SELECT * FROM users;
```

```bash
# Bash komutu
npm install
```
```

---

## 📖 Dokümantasyon Okuma Sırası

### Yeni Geliştirici İçin
1. README.md (Genel bakış)
2. BASLANGIC_REHBERI.md (Kurulum)
3. KOD_DOKUMANTASYONU.md (Kod yapısı)
4. GUNCELLEME_REHBERI.md (Güncelleme süreci)
5. DEGISIKLIK_GUNLUGU.md (Geçmiş)

### Deneyimli Geliştirici İçin
1. HIZLI_BASLANGIC.md (Hızlı kurulum)
2. KOD_DOKUMANTASYONU.md (Referans)
3. DEGISIKLIK_GUNLUGU.md (Son değişiklikler)

### Katkıda Bulunacak Kişi İçin
1. PROJE_DOKUMANTASYONU.md (Katkı kuralları)
2. GUNCELLEME_REHBERI.md (Güncelleme formatı)
3. KOD_DOKUMANTASYONU.md (Kod yapısı)

---

## 🔍 Hızlı Arama

### Bir Özellik Nasıl Çalışıyor?
→ KOD_DOKUMANTASYONU.md

### Bir Özellik Ne Zaman Eklendi?
→ DEGISIKLIK_GUNLUGU.md

### Nasıl Güncelleme Kaydı Yapılır?
→ GUNCELLEME_REHBERI.md

### Projeyi Nasıl Kurarım?
→ BASLANGIC_REHBERI.md veya HIZLI_BASLANGIC.md

### API Fonksiyonları Neler?
→ KOD_DOKUMANTASYONU.md → Backend API bölümü

### Veritabanı Şeması Nedir?
→ KOD_DOKUMANTASYONU.md → Veritabanı Şeması bölümü

### Hangi Teknolojiler Kullanılıyor?
→ KOD_DOKUMANTASYONU.md → Teknoloji Stack bölümü

---

## 💡 İpuçları

### 1. Düzenli Güncelleme
Dokümantasyonu her zaman güncel tutun. Eski dokümantasyon yok hükmündedir.

### 2. Detaylı Açıklama
"Güncelleme yapıldı" yerine "Login fonksiyonuna email validasyonu eklendi" yazın.

### 3. Teknik Detaylar
Her zaman dosya yolu ve satır numaralarını belirtin.

### 4. Örnekler
Mümkün olduğunca kod örnekleri ekleyin.

### 5. Linkler
İlgili bölümlere link verin.

---

## 📞 Yardım

Dokümantasyon hakkında sorularınız için:

1. Bu dosyayı okuyun
2. İlgili dokümantasyon dosyasını kontrol edin
3. GUNCELLEME_REHBERI.md'ye bakın

---

## 📈 Dokümantasyon Metrikleri

### Mevcut Durum
- **Toplam Dokümantasyon Dosyası:** 7+
- **Toplam Sayfa:** 100+
- **Toplam Kelime:** 20,000+
- **Kapsam:** %95+

### Hedefler
- [ ] %100 kod kapsama
- [ ] Her bileşen için örnek kod
- [ ] Video eğitimler
- [ ] İnteraktif dokümantasyon

---

**Son Güncelleme:** 2024-11-14  
**Versiyon:** 1.0.0  
**Yazar:** DashFRC Team
