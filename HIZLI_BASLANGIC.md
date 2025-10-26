# ⚡ 10 Dakikada AI Asistanı - Hızlı Başlangıç

**En hızlı yol! Sadece kopyala-yapıştır.**

---

## 📝 Ön Hazırlık (5 dakika)

### 1. Hesaplar Oluştur

**Vast.ai:**
```
1. https://vast.ai → Sign Up
2. Email doğrula
3. $10 kredi yükle
```

**Ngrok:**
```
1. https://dashboard.ngrok.com/signup → Sign Up
2. Auth token'ı kopyala: 2abc123...
```

---

## 🚀 Kurulum (5 dakika)

### 2. Vast.ai'da Makine Kirala

```
1. Search Offers → RTX 3060 seç
2. Rent → pytorch/pytorch:latest
3. Create & Start Instance
4. SSH komutunu kopyala
```

### 3. SSH Bağlan ve Kur

**PowerShell'de çalıştır:**

```powershell
# SSH bağlan (Vast.ai'dan kopyaladığınız komut)
ssh -p 12345 root@ssh4.vast.ai
```

**Vast.ai makinesinde çalıştır (sırayla):**

```bash
# 1. Sistem güncelle
apt update && apt upgrade -y

# 2. Ollama kur
curl -fsSL https://ollama.com/install.sh | sh

# 3. Model indir (5-10 dakika)
ollama pull llama3.1

# 4. Ollama başlat
OLLAMA_HOST=0.0.0.0:11434 ollama serve &

# 5. Ngrok indir
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-*.tgz

# 6. Ngrok auth (KENDİ token'ınızı yazın!)
./ngrok authtoken 2abc123def456...

# 7. Ngrok başlat
./ngrok http 11434
```

**ÖNEMLİ:** Ngrok URL'ini kopyalayın!
```
Forwarding: https://abc123.ngrok.io
```

---

## 🔧 DashFRC Ayarları

### 4. .env Dosyasını Düzenle

**Local bilgisayarınızda:**

```bash
# DashFRC dizinine git
cd d:\dashfrc

# .env dosyası oluştur
copy .env.example .env

# .env dosyasını aç
notepad .env
```

**Şu satırları bul ve düzenle:**

```env
# Ngrok URL'inizi yazın (abc123 yerine KENDİ URL'iniz!)
VITE_AI_API_URL=https://abc123.ngrok.io/api/generate
VITE_AI_MODEL_NAME=llama3.1:latest
```

**Kaydet (Ctrl+S)**

---

## ✅ Test Et

### 5. Başlat ve Test Et

```bash
# DashFRC'yi başlat
npm run dev
```

**Tarayıcıda:**
```
1. http://localhost:5173 aç
2. "AI Asistanı" butonuna tıkla
3. Yeşil nokta görüyor musun? ✅
4. Soru sor: "FRC nedir?"
5. Cevap geldi mi? 🎉 BAŞARILI!
```

---

## 🎯 Günlük Kullanım

### Sabah (Başlatma)

```bash
# 1. Vast.ai instance'ı başlat (Dashboard)
# 2. SSH bağlan
ssh -p 12345 root@ssh4.vast.ai

# 3. Ollama başlat
OLLAMA_HOST=0.0.0.0:11434 ollama serve &

# 4. Ngrok başlat
./ngrok http 11434

# 5. Yeni URL'i .env'e yaz
# 6. DashFRC başlat
npm run dev
```

### Akşam (Kapatma)

```bash
# 1. DashFRC durdur (Ctrl+C)
# 2. Vast.ai instance durdur (Dashboard)
# ⚠️ UNUTMA: Durdurmayı unutursan para ödemeye devam edersin!
```

---

## 🆘 Sorun mu var?

### Kırmızı "Çevrimdışı" Göstergesi

```bash
# Vast.ai'da kontrol et:

# Ollama çalışıyor mu?
curl http://localhost:11434/api/tags

# Çalışmıyorsa:
pkill ollama
OLLAMA_HOST=0.0.0.0:11434 ollama serve &

# Ngrok çalışıyor mu?
ps aux | grep ngrok

# Çalışmıyorsa:
./ngrok http 11434
```

### .env Dosyası Doğru mu?

```env
# ✅ DOĞRU:
VITE_AI_API_URL=https://abc123.ngrok.io/api/generate

# ❌ YANLIŞ:
VITE_AI_API_URL=http://abc123.ngrok.io/api/generate  (http değil https!)
VITE_AI_API_URL=https://abc123.ngrok.io              (/api/generate yok!)
VITE_AI_API_URL=abc123.ngrok.io/api/generate         (https:// yok!)
```

---

## 💰 Maliyet

**RTX 3060:** $0.20/saat
- Günde 8 saat: $1.60
- Ayda 20 gün: $32

**💡 İpucu:** Kullanmadığında instance'ı durdur!

---

## 📚 Daha Fazla Bilgi

- **Detaylı Rehber:** `BASLANGIC_REHBERI.md`
- **VPS Deployment:** `vps-deployment/VPS_DEPLOYMENT.md`
- **Vast.ai Rehberi:** `VAST_AI_SETUP.md`

---

**Başarılar! 🎉**

Sorun mu var? → `BASLANGIC_REHBERI.md` → Bölüm 9: Sorun Giderme
