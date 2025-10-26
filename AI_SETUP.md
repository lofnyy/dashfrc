# 🤖 AI Asistanı Kurulum Rehberi

## Fine-tuned Llama Modelinizi DashFRC'ye Entegre Edin

---

## 📋 Seçenekler

### 1. **Ollama ile Yerel Hosting** (Önerilen - Başlangıç için)

#### Adım 1: Ollama Kurulumu
```bash
# Windows için
winget install Ollama.Ollama

# veya https://ollama.com/download adresinden indirin
```

#### Adım 2: Modelinizi Yükleyin
```bash
# Standart Llama 3.1 modeli
ollama pull llama3.1

# veya kendi fine-tune modelinizi import edin
ollama create my-frc-model -f Modelfile
```

#### Adım 3: Modelfile Örneği (Fine-tuned Model için)
```dockerfile
# Modelfile
FROM llama3.1:latest

# System prompt - FRC konularında uzmanlaşmış
SYSTEM """
Sen bir FRC (FIRST Robotics Competition) uzmanısın. 
Robotik, programlama, mekanik, elektrik ve takım yönetimi konularında yardımcı oluyorsun.
Python, Java, C++ dillerinde kod örnekleri verebilirsin.
WPILib, FRC Robot Code ve diğer FRC araçları hakkında bilgin var.
"""

# Parameters
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER top_k 40
```

#### Adım 4: Modeli Çalıştırın
```bash
# Modeli başlat
ollama run my-frc-model

# API'yi test edin
curl http://localhost:11434/api/generate -d '{
  "model": "my-frc-model",
  "prompt": "FRC robotunda motor kontrolü nasıl yapılır?"
}'
```

#### Adım 5: DashFRC .env Ayarları
```env
VITE_AI_API_URL=http://localhost:11434/api/generate
VITE_AI_MODEL_NAME=my-frc-model
```

---

### 2. **Hugging Face Inference API** (Cloud Hosting)

#### Adım 1: Model Upload
```bash
# Hugging Face'e modelinizi yükleyin
huggingface-cli login
huggingface-cli upload your-username/frc-llama-model ./model
```

#### Adım 2: Inference API Aktif Edin
- Hugging Face model sayfanızda "Deploy" > "Inference API"
- API endpoint'i kopyalayın

#### Adım 3: DashFRC Entegrasyonu
`src/aiService.js` dosyasını güncelleyin:

```javascript
const AI_API_URL = 'https://api-inference.huggingface.co/models/your-username/frc-llama-model'
const HF_TOKEN = import.meta.env.VITE_HF_TOKEN

const response = await fetch(AI_API_URL, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${HF_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    inputs: prompt,
    parameters: {
      max_new_tokens: 2000,
      temperature: 0.7,
      top_p: 0.9,
    }
  })
})
```

---

### 3. **Replicate** (Kolay Cloud Hosting)

#### Adım 1: Replicate'e Model Yükleyin
```bash
# Cog ile model paketleyin
cog push r8.im/your-username/frc-llama-model
```

#### Adım 2: API Key Alın
- https://replicate.com/account/api-tokens

#### Adım 3: DashFRC Entegrasyonu
```javascript
const response = await fetch('https://api.replicate.com/v1/predictions', {
  method: 'POST',
  headers: {
    'Authorization': `Token ${REPLICATE_API_TOKEN}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    version: 'your-model-version-id',
    input: { prompt: message }
  })
})
```

---

### 4. **vLLM ile Kendi Sunucunuz** (Production için)

#### Adım 1: vLLM Kurulumu
```bash
pip install vllm

# Modelinizi çalıştırın
python -m vllm.entrypoints.openai.api_server \
  --model ./your-finetuned-model \
  --host 0.0.0.0 \
  --port 8000
```

#### Adım 2: Nginx Reverse Proxy
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location /v1/ {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Adım 3: DashFRC Ayarları
```env
VITE_AI_API_URL=https://your-domain.com/v1/completions
VITE_AI_MODEL_NAME=your-model-name
```

---

## 🎓 Fine-tuning Önerileri

### FRC Konularında Dataset Hazırlama

```jsonl
{"messages": [{"role": "user", "content": "FRC robotunda PID kontrolü nasıl yapılır?"}, {"role": "assistant", "content": "FRC robotunda PID kontrolü için WPILib'in PIDController sınıfını kullanabilirsiniz..."}]}
{"messages": [{"role": "user", "content": "Autonomous modda robot nasıl hareket ettirilir?"}, {"role": "assistant", "content": "Autonomous modda robot hareketini şu şekilde programlayabilirsiniz..."}]}
```

### Fine-tuning Komutları

**Unsloth ile (Hızlı & Verimli):**
```python
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name = "unsloth/llama-3.1-8b-bnb-4bit",
    max_seq_length = 2048,
    dtype = None,
    load_in_4bit = True,
)

# Fine-tune
trainer = SFTTrainer(
    model = model,
    train_dataset = dataset,
    dataset_text_field = "text",
    max_seq_length = 2048,
)

trainer.train()
```

---

## 🧪 Test Etme

### 1. Ollama Test
```bash
curl http://localhost:11434/api/generate -d '{
  "model": "my-frc-model",
  "prompt": "FRC robotunda motor kontrolü nasıl yapılır?",
  "stream": false
}'
```

### 2. DashFRC'de Test
1. Uygulamayı başlatın: `npm run dev`
2. "AI Asistanı" butonuna tıklayın
3. Sağ üstte yeşil nokta görmelisiniz (Çevrimiçi)
4. Bir soru sorun!

---

## 🔧 Sorun Giderme

### "AI Servisi Çevrimdışı" Hatası
```bash
# Ollama çalışıyor mu kontrol edin
ollama list

# API'yi test edin
curl http://localhost:11434/api/tags
```

### CORS Hatası
Ollama varsayılan olarak CORS'u destekler. Eğer sorun yaşıyorsanız:

```bash
# Windows'ta Ollama'yı CORS ile başlatın
set OLLAMA_ORIGINS=*
ollama serve
```

### Model Yükleme Hatası
```bash
# Modeli yeniden yükleyin
ollama pull llama3.1

# veya
ollama create my-frc-model -f Modelfile
```

---

## 📊 Performans Optimizasyonu

### GPU Kullanımı
```bash
# CUDA ile
ollama run my-frc-model --gpu

# Metal (Mac) ile
ollama run my-frc-model --metal
```

### Quantization
```python
# 4-bit quantization ile daha hızlı
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name = "your-model",
    load_in_4bit = True,  # 4-bit quantization
)
```

---

## 🚀 Production Deployment

### Docker ile Deploy
```dockerfile
FROM ollama/ollama

# Modelinizi kopyalayın
COPY ./model /root/.ollama/models

# Ollama'yı başlatın
CMD ["ollama", "serve"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  ollama:
    image: ollama/ollama
    ports:
      - "11434:11434"
    volumes:
      - ./models:/root/.ollama/models
    environment:
      - OLLAMA_ORIGINS=*
```

---

## 📚 Kaynaklar

- **Ollama Docs:** https://github.com/ollama/ollama
- **Unsloth (Fine-tuning):** https://github.com/unslothai/unsloth
- **vLLM:** https://github.com/vllm-project/vllm
- **Hugging Face:** https://huggingface.co/docs
- **WPILib Docs:** https://docs.wpilib.org

---

## 💡 İpuçları

1. **Başlangıç için Ollama kullanın** - En kolay kurulum
2. **Fine-tuning için FRC dataset'i hazırlayın** - Kaliteli veri = İyi model
3. **System prompt'u optimize edin** - Model davranışını yönlendirir
4. **Production'da vLLM kullanın** - En hızlı inference
5. **Quantization kullanın** - Daha az RAM, daha hızlı

---

**Başarılar! 🎉**

Sorularınız için: GitHub Issues veya Discord
