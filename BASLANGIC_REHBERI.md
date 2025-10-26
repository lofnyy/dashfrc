# 🎯 DashFRC AI Asistanı - Baştan Sona Kurulum Rehberi

**Hiçbir adım atlanmadan, sıfırdan AI asistanınızı çalıştırın!**

---

## 📋 İçindekiler

1. [Gerekli Hesaplar](#1-gerekli-hesaplar)
2. [Vast.ai ile Başlangıç](#2-vastai-ile-başlangıç)
3. [SSH Bağlantısı](#3-ssh-bağlantısı)
4. [Ollama Kurulumu](#4-ollama-kurulumu)
5. [Model Yükleme](#5-model-yükleme)
6. [Public URL (Ngrok)](#6-public-url-ngrok)
7. [DashFRC Entegrasyonu](#7-dashfrc-entegrasyonu)
8. [Test Etme](#8-test-etme)
9. [Sorun Giderme](#9-sorun-giderme)

---

## 1. Gerekli Hesaplar

### 1.1 Vast.ai Hesabı Oluşturun

**Adım 1:** Tarayıcınızı açın ve şu adrese gidin:
```
https://vast.ai
```

**Adım 2:** Sağ üstteki **"Sign Up"** butonuna tıklayın

**Adım 3:** Bilgilerinizi girin:
- Email adresiniz
- Şifre (güçlü bir şifre seçin)
- "Create Account" butonuna tıklayın

**Adım 4:** Email'inizi doğrulayın
- Gelen kutunuzu kontrol edin
- Vast.ai'dan gelen doğrulama linkine tıklayın

**Adım 5:** Kredi yükleyin
- Dashboard'a giriş yapın
- Sol menüden **"Billing"** seçin
- **"Add Credit"** butonuna tıklayın
- En az **$10** yükleyin (kredi kartı gerekli)
- İlk kullanım için $10-20 yeterli

### 1.2 Ngrok Hesabı Oluşturun (Ücretsiz)

**Adım 1:** Şu adrese gidin:
```
https://dashboard.ngrok.com/signup
```

**Adım 2:** Ücretsiz hesap oluşturun
- Email ile kayıt olun
- veya Google hesabınızla giriş yapın

**Adım 3:** Auth Token'ınızı kopyalayın
- Dashboard'da **"Your Authtoken"** bölümüne gidin
- Token'ı kopyalayın (örnek: `2abc123def456...`)
- Bu token'ı bir yere not edin, sonra lazım olacak!

---

## 2. Vast.ai ile Başlangıç

### 2.1 GPU Makine Kiralama

**Adım 1:** Vast.ai'a giriş yapın
```
https://vast.ai
```

**Adım 2:** Sol menüden **"Search Offers"** seçin

**Adım 3:** Filtreleri ayarlayın:

**GPU Filtresi:**
- "GPU Name" dropdown'ından **"RTX 3060"** seçin
- veya **"RTX 4070"** (biraz daha pahalı ama hızlı)

**RAM Filtresi:**
- Minimum: **16 GB**
- Önerilen: **32 GB**

**Disk Filtresi:**
- Minimum: **50 GB**

**Reliability Filtresi:**
- Minimum: **95%** (güvenilir makineler)

**DLPerf Filtresi:**
- Minimum: **50** (performans göstergesi)

**Adım 4:** Sıralama
- Üstteki "Sort by" dropdown'ından **"$/hr"** seçin
- En ucuz makineler en üstte görünecek

**Adım 5:** Makine seçin
- Listeden bir makine seçin
- Fiyat: **$0.15-0.30/saat** arası ideal
- **"Rent"** butonuna tıklayın

**Adım 6:** Konfigürasyon
- **Image:** "pytorch/pytorch:latest" seçin
- veya "ubuntu:22.04"
- **Disk Space:** 50 GB
- **"Create & Start Instance"** butonuna tıklayın

**Adım 7:** Bekleyin
- Makine başlatılıyor... (30-60 saniye)
- Status: "running" olana kadar bekleyin

---

## 3. SSH Bağlantısı

### 3.1 SSH Bilgilerini Alın

**Adım 1:** Vast.ai Dashboard'da **"Instances"** sekmesine gidin

**Adım 2:** Çalışan makinenizi bulun (yeşil "running" yazısı)

**Adım 3:** **"Connect"** butonuna tıklayın

**Adım 4:** SSH komutunu kopyalayın
```bash
ssh -p 12345 root@ssh4.vast.ai -L 8080:localhost:8080
```

### 3.2 Windows'ta SSH Bağlantısı

**Seçenek 1: PowerShell (Önerilen)**

**Adım 1:** Windows tuşuna basın, "PowerShell" yazın, Enter

**Adım 2:** SSH komutunu yazın:
```powershell
ssh root@83.108.167.92 -p 39002
```

**Adım 3:** İlk bağlantıda şu mesaj çıkacak:
```
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```
**"yes"** yazın ve Enter

**Adım 4:** Şifre girin:
```
root@83.108.167.92's password:
```
Şifreyi yapıştırın: `rri_t3gWphP6cCSgZ4sW`
(Görünmez ama yazılıyor, Enter'a basın)

**Adım 5:** Başarılı bağlantı!
```
Welcome to Ubuntu 22.04 LTS
root@vast-machine:~#
```

**Seçenek 2: PuTTY**

**Adım 1:** PuTTY'yi indirin:
```
https://www.putty.org/
```

**Adım 2:** PuTTY'yi açın

**Adım 3:** Session ayarları (Ana ekran):
- **Host Name (or IP address):** `83.108.167.92`
- **Port:** `39002`
- **Connection type:** `SSH` (seçili olmalı)

**Adım 4:** **"Open"** butonuna tıklayın

**Adım 5:** İlk bağlantıda güvenlik uyarısı:
```
The server's host key is not cached in the registry.
```
**"Yes"** veya **"Accept"** butonuna tıklayın

**Adım 6:** Siyah terminal ekranı açılacak, login olun:
```
login as: root
```
**"root"** yazın ve Enter

**Adım 7:** Şifre girin:
```
root@83.108.167.92's password:
```
Şifreyi yapıştırın: `rri_t3gWphP6cCSgZ4sW`
(Görünmez ama yazılıyor, Enter'a basın)

**Adım 8:** Başarılı bağlantı!
```
Welcome to Ubuntu 22.04 LTS
root@vast-machine:~#
```

### 3.3 Bağlantı Başarılı mı?

Başarılı bağlantıda şöyle bir ekran görmelisiniz:
```
Welcome to Ubuntu 22.04 LTS
root@vast-machine:~#
```

---

## 4. Ollama Kurulumu

### 4.1 Sistem Güncellemesi

**Adım 1:** SSH bağlantısında şu komutu çalıştırın:
```bash
apt update
```
Enter tuşuna basın, bekleyin (30 saniye)

**Adım 2:** Sistemi güncelleyin:
```bash
apt upgrade -y
```
Enter tuşuna basın, bekleyin (2-3 dakika)

### 4.2 Ollama Kurulumu

**Adım 1:** Ollama kurulum script'ini indirin ve çalıştırın:
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Ne oluyor?**
- Script otomatik olarak Ollama'yı indiriyor
- Gerekli bağımlılıkları kuruyor
- 1-2 dakika sürer

**Başarılı kurulum mesajı:**
```
>>> Ollama has been installed successfully!
```

**Adım 2:** Ollama'nın kurulduğunu kontrol edin:
```bash
ollama --version
```

Şöyle bir çıktı görmelisiniz:
```
ollama version is 0.x.x
```

---

## 5. Model Yükleme

### 5.1 Llama 3.1 Modelini İndirin

**Adım 1:** Model indirme komutunu çalıştırın:
```bash
ollama pull llama3.1
```

**Ne oluyor?**
- Llama 3.1 modeli indiriliyor (4-5 GB)
- İlerleme çubuğu göreceksiniz
- 5-10 dakika sürebilir (internet hızınıza bağlı)

**İndirme ekranı:**
```
pulling manifest
pulling 8eeb52dfb3bb... 100% ▕████████████▏ 4.7 GB
pulling 73b313b5552d... 100% ▕████████████▏ 1.5 KB
pulling 0ba8f0e314b4... 100% ▕████████████▏  12 KB
pulling 56bb8bd477a5... 100% ▕████████████▏   96 B
pulling 1a4c3c319823... 100% ▕████████████▏  485 B
verifying sha256 digest
writing manifest
success
```

**Adım 2:** Model'in indiğini kontrol edin:
```bash
ollama list
```

Çıktı:
```
NAME            ID              SIZE    MODIFIED
llama3.1:latest abc123def456    4.7 GB  2 minutes ago
```

### 5.2 Model'i Test Edin

**Adım 1:** Model'i çalıştırın:
```bash
ollama run llama3.1
```

**Adım 2:** Bir soru sorun:
```
>>> Merhaba, FRC nedir?
```

**Adım 3:** Cevap gelirse başarılı! Çıkmak için:
```
>>> /bye
```

---

## 6. Public URL (Ngrok)

### 6.1 Ollama'yı Arka Planda Başlatın

**Adım 1:** Ollama'yı public olarak başlatın:
```bash
OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

**Ne oluyor?**
- Ollama API servisi başlatılıyor
- Port 11434'te dinliyor
- `&` işareti arka planda çalıştırıyor

**Başarılı mesaj:**
```
Listening on 0.0.0.0:11434
```

**Adım 2:** Servisin çalıştığını kontrol edin:
```bash
curl http://localhost:11434/api/tags
```

Şöyle bir çıktı görmelisiniz:
```json
{"models":[{"name":"llama3.1:latest","modified_at":"..."}]}
```

### 6.2 Ngrok Kurulumu

**Adım 1:** Ngrok'u indirin:
```bash
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
```

**Adım 2:** Arşivi açın:
```bash
tar xvzf ngrok-*.tgz
```

**Adım 3:** Ngrok'un indiğini kontrol edin:
```bash
./ngrok version
```

Çıktı:
```
ngrok version 3.x.x
```

### 6.3 Ngrok'u Yapılandırın

**Adım 1:** Auth token'ınızı kullanın (daha önce kopyaladığınız):
```bash
./ngrok authtoken 2abc123def456...
```

**ÖNEMLİ:** `2abc123def456...` yerine KENDİ token'ınızı yazın!

**Başarılı mesaj:**
```
Authtoken saved to configuration file: /root/.ngrok2/ngrok.yml
```

### 6.4 Tunnel Başlatın

**Adım 1:** Ngrok tunnel'ı başlatın:
```bash
./ngrok http 11434
```

**Ekranda şöyle bir şey göreceksiniz:**
```
ngrok

Session Status                online
Account                       your-email@example.com
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123.ngrok.io -> http://localhost:11434

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**ÖNEMLİ:** `https://abc123.ngrok.io` URL'ini kopyalayın!
- Bu sizin public AI API URL'iniz
- Her seferinde farklı olacak
- Bir yere not edin!

**Adım 2:** Yeni bir terminal/PowerShell penceresi açın (ngrok çalışmaya devam etmeli)

---

## 7. DashFRC Entegrasyonu

### 7.1 .env Dosyası Oluşturun

**Adım 1:** DashFRC projenizin ana dizinine gidin:
```bash
cd d:\dashfrc
```

**Adım 2:** `.env` dosyası oluşturun (yoksa):
```bash
copy .env.example .env
```

**Adım 3:** `.env` dosyasını açın:
- VS Code ile: `code .env`
- veya Notepad ile: `notepad .env`

**Adım 4:** Şu satırları bulun ve düzenleyin:
```env
# AI Configuration
VITE_AI_API_URL=http://localhost:11434/api/generate
VITE_AI_MODEL_NAME=llama3.1:latest
```

**Adım 5:** Ngrok URL'inizi yazın:
```env
# AI Configuration
VITE_AI_API_URL=https://abc123.ngrok.io/api/generate
VITE_AI_MODEL_NAME=llama3.1:latest
```

**ÖNEMLİ:** 
- `abc123.ngrok.io` yerine KENDİ ngrok URL'inizi yazın!
- `/api/generate` kısmını unutmayın!
- `https://` ile başlamalı!

**Adım 6:** Dosyayı kaydedin (Ctrl+S)

### 7.2 Supabase Ayarları (Eğer yoksa)

**Adım 1:** `.env` dosyasında Supabase ayarlarını kontrol edin:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Adım 2:** Eğer boşsa, Supabase'den alın:
1. https://supabase.com → Projenize gidin
2. Settings → API
3. URL ve anon key'i kopyalayın
4. `.env` dosyasına yapıştırın

---

## 8. Test Etme

### 8.1 DashFRC'yi Başlatın

**Adım 1:** Terminal/PowerShell'de DashFRC dizinine gidin:
```bash
cd d:\dashfrc
```

**Adım 2:** Bağımlılıkları yükleyin (ilk kez çalıştırıyorsanız):
```bash
npm install
```
Bekleyin (1-2 dakika)

**Adım 3:** Development server'ı başlatın:
```bash
npm run dev
```

**Başarılı mesaj:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Adım 4:** Tarayıcınızı açın ve şu adrese gidin:
```
http://localhost:5173
```

### 8.2 AI Asistanı'nı Test Edin

**Adım 1:** DashFRC ana sayfasında **"AI Asistanı"** butonuna tıklayın

**Adım 2:** Sağ üstte yeşil nokta görüyor musunuz?
- ✅ **Yeşil nokta + "Çevrimiçi"** = Başarılı!
- ❌ **Kırmızı nokta + "Çevrimdışı"** = Sorun var (Adım 9'a bakın)

**Adım 3:** Bir soru sorun:
```
FRC robotunda motor kontrolü nasıl yapılır?
```

**Adım 4:** Cevap geliyor mu?
- ✅ Cevap geliyorsa: **BAŞARILI! 🎉**
- ❌ Hata mesajı geliyorsa: Adım 9'a bakın

### 8.3 Konsol Kontrolü

**Adım 1:** Tarayıcıda **F12** tuşuna basın

**Adım 2:** **"Console"** sekmesine gidin

**Adım 3:** Şu mesajları görüyor musunuz?
```
Pending tutorials: []
Current user ID: 1
Team ID: null
Is Admin: false
```

**Adım 4:** Hata var mı?
- ❌ Kırmızı hata mesajları varsa: Adım 9'a bakın
- ✅ Hata yoksa: Her şey yolunda!

---

## 9. Sorun Giderme

### 9.1 "AI Servisi Çevrimdışı" Hatası

**Sorun:** Kırmızı nokta + "Çevrimdışı" yazısı

**Çözüm 1:** Ngrok çalışıyor mu?
```bash
# Vast.ai SSH bağlantısında kontrol edin
ps aux | grep ngrok
```

Çıktı yoksa, ngrok'u yeniden başlatın:
```bash
./ngrok http 11434
```

**Çözüm 2:** Ollama çalışıyor mu?
```bash
curl http://localhost:11434/api/tags
```

Hata alırsanız, Ollama'yı yeniden başlatın:
```bash
pkill ollama
OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

**Çözüm 3:** .env dosyası doğru mu?
- `.env` dosyasını açın
- `VITE_AI_API_URL` doğru mu kontrol edin
- `https://` ile başlıyor mu?
- `/api/generate` ile bitiyor mu?

**Çözüm 4:** DashFRC'yi yeniden başlatın
```bash
# Ctrl+C ile durdurun
npm run dev
```

### 9.2 "CORS Error" Hatası

**Sorun:** Konsolda "CORS policy" hatası

**Çözüm:** Ollama'yı CORS ile yeniden başlatın:
```bash
pkill ollama
OLLAMA_ORIGINS=* OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

### 9.3 "Connection Refused" Hatası

**Sorun:** Bağlantı reddedildi

**Çözüm 1:** Ngrok URL'i doğru mu?
- Ngrok terminal penceresine bakın
- URL'i yeniden kopyalayın
- `.env` dosyasına yapıştırın

**Çözüm 2:** Ngrok ücretsiz limitini aştınız mı?
- Ngrok ücretsiz: 1 tunnel, 40 bağlantı/dakika
- Yeni bir ngrok hesabı oluşturun
- veya ücretli plana geçin

### 9.4 "Model Not Found" Hatası

**Sorun:** Model bulunamadı

**Çözüm:** Model adı doğru mu?
```bash
# Vast.ai'da modelleri listeleyin
ollama list
```

`.env` dosyasında model adını düzeltin:
```env
VITE_AI_MODEL_NAME=llama3.1:latest
```

### 9.5 Yavaş Cevaplar

**Sorun:** AI çok yavaş cevap veriyor

**Çözüm 1:** GPU kullanılıyor mu?
```bash
nvidia-smi
```

GPU kullanımı %0 ise:
```bash
pkill ollama
CUDA_VISIBLE_DEVICES=0 OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

**Çözüm 2:** Daha küçük model kullanın:
```bash
ollama pull llama3.1:7b
```

`.env` dosyasını güncelleyin:
```env
VITE_AI_MODEL_NAME=llama3.1:7b
```

---

## 10. Günlük Kullanım

### 10.1 Sabah Başlatma

**Adım 1:** Vast.ai'da instance'ı başlatın
- Dashboard → Instances
- "Start" butonuna tıklayın

**Adım 2:** SSH bağlanın
```bash
ssh -p 12345 root@ssh4.vast.ai
```

**Adım 3:** Ollama'yı başlatın
```bash
OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

**Adım 4:** Ngrok'u başlatın
```bash
./ngrok http 11434
```

**Adım 5:** Yeni ngrok URL'ini `.env` dosyasına yazın

**Adım 6:** DashFRC'yi başlatın
```bash
npm run dev
```

### 10.2 Akşam Kapatma

**Adım 1:** DashFRC'yi durdurun (Ctrl+C)

**Adım 2:** Ngrok'u durdurun (Ctrl+C)

**Adım 3:** Vast.ai instance'ı durdurun
- Dashboard → Instances
- "Stop" butonuna tıklayın
- **ÖNEMLİ:** Durdurmayı unutmayın, yoksa para ödemeye devam edersiniz!

---

## 11. Maliyet Hesaplama

### Örnek Kullanım:
- **Makine:** RTX 3060 - $0.20/saat
- **Günlük kullanım:** 8 saat
- **Aylık kullanım:** 20 gün

**Hesaplama:**
```
Günlük: $0.20 × 8 saat = $1.60
Aylık: $1.60 × 20 gün = $32
```

**İpucu:** Kullanmadığınızda instance'ı durdurun!

---

## 12. Sık Sorulan Sorular

### S1: Ngrok URL'i her seferinde değişiyor, ne yapmalıyım?

**C:** İki seçenek:
1. Her seferinde `.env` dosyasını güncelleyin (ücretsiz)
2. Ngrok ücretli plan alın ($8/ay) - sabit URL

### S2: Kendi fine-tuned modelimi nasıl yüklerim?

**C:** 
```bash
# Local'den Vast.ai'a yükle
scp -P 12345 ./model.gguf root@ssh4.vast.ai:/root/.ollama/models/

# Modelfile oluştur
nano Modelfile
```

```dockerfile
FROM ./model.gguf
```

```bash
ollama create my-frc-model -f Modelfile
```

`.env` dosyasını güncelleyin:
```env
VITE_AI_MODEL_NAME=my-frc-model
```

### S3: Vast.ai instance'ım kapandı, verilerim gitti mi?

**C:** Evet, Vast.ai ephemeral (geçici) storage kullanır. Modelinizi yedekleyin:
```bash
scp -P 12345 root@ssh4.vast.ai:/root/.ollama/models/* ./backup/
```

### S4: Daha ucuz alternatif var mı?

**C:** Evet:
- **RunPod:** Biraz daha pahalı ama daha güvenilir
- **Modal:** Serverless, sadece kullanımda ödeme
- **Kendi VPS:** Uzun vadede daha ucuz (vps-deployment klasörüne bakın)

---

## 13. Yardım ve Destek

### Sorun mu yaşıyorsunuz?

1. **Konsolu kontrol edin** (F12 → Console)
2. **Logları kontrol edin:**
   ```bash
   # Vast.ai'da
   tail -f /var/log/ollama.log
   ```
3. **GitHub Issues:** Sorunuzu açın
4. **Discord:** Topluluğa sorun

---

## ✅ Başarı Kontrol Listesi

Hepsini tamamladınız mı?

- [ ] Vast.ai hesabı oluşturuldu
- [ ] Ngrok hesabı oluşturuldu
- [ ] GPU makine kiralandı
- [ ] SSH bağlantısı yapıldı
- [ ] Ollama kuruldu
- [ ] Llama 3.1 modeli indirildi
- [ ] Ngrok tunnel başlatıldı
- [ ] .env dosyası güncellendi
- [ ] DashFRC başlatıldı
- [ ] AI Asistanı test edildi
- [ ] Yeşil "Çevrimiçi" göstergesi görüldü
- [ ] Soru soruldu ve cevap alındı

**Hepsi tamamsa: TEBR İKLER! 🎉**

---

**Son Güncelleme:** 26 Ekim 2025
**Versiyon:** 1.0
**Yazar:** DashFRC Team
