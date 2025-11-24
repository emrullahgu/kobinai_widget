# 🚀 Ultra AI ChatBot - Profesyonel Çoklu AI Asistanı

**En gelişmiş, en eksiksiz AI Chatbot projesi!**

Ses, görüntü, video ve tüm büyük AI modellerini tek bir platformda kullanın!

## ✨ Özellikler

### 🤖 Çoklu AI Modelleri
- **GPT-4** - OpenAI'nin en güçlü modeli
- **GPT-3.5 Turbo** - Hızlı ve verimli
- **Claude 3** - Anthropic'in akıllı asistanı
- **Gemini Pro** - Google'ın AI modeli
- **Groq** - En hızlı LLM inference (Mixtral, Llama 3)
- **Ollama** - Yerel model desteği (Mistral, Llama 2)
- **Otomatik** - En uygun modeli seç

### 🎤 Ses Özellikleri
- Ses kaydı ile mesaj gönderme
- Speech-to-Text (Whisper API)
- Text-to-Speech (OpenAI TTS)
- Gerçek zamanlı ses tanıma

### 🖼️ Görüntü Analizi
- Resim yükleme ve analiz
- GPT-4 Vision
- Gemini Pro Vision
- Detaylı görsel açıklamalar

### 🎥 Video Görüşme
- WebRTC ile gerçek zamanlı video call
- Peer-to-peer bağlantı
- Kamera ve mikrofon kontrolü
- HD video kalitesi (720p/1080p)
- Picture-in-picture görünüm

### 🎨 Modern UI/UX
- Gradient tasarım
- Dark mode
- Responsive (mobil uyumlu)
- Smooth animasyonlar
- Model seçici panel
- Ayarlar menüsü

## 🛠️ Kurulum

### 1. Bağımlılıkları Yükle
```bash
npm install
```

### 2. API Anahtarlarını Ekle

`.env.local` dosyası oluştur:

```bash
# İstediğiniz AI servisini kullanabilirsiniz!

# OpenAI (GPT-4, DALL-E, Whisper)
OPENAI_API_KEY=sk-...

# Anthropic Claude
ANTHROPIC_API_KEY=sk-ant-...

# Google Gemini
GOOGLE_API_KEY=AIza...

# Groq (ÇOK HIZLI!)
GROQ_API_KEY=gsk_...

# Replicate
REPLICATE_API_TOKEN=r8_...

# Hugging Face
HUGGINGFACE_API_KEY=hf_...
```

**API Anahtarı Nereden Alınır?**
- OpenAI: https://platform.openai.com/api-keys
- Claude: https://console.anthropic.com/
- Gemini: https://makersuite.google.com/app/apikey
- Groq: https://console.groq.com/keys (ÜCRETSİZ + ÇOK HIZLI!)

### 3. Başlat

```bash
npm run dev
```

Tarayıcıda: http://localhost:3000

## 🏠 Yerel Ollama Kullanımı

```bash
# Ollama kur
curl https://ollama.ai/install.sh | sh

# Model çalıştır
ollama run mistral

# Chatbot otomatik bağlanacak!
```

## 📦 Teknoloji Stack

- **Frontend:** React 18 + Next.js 15 + TypeScript
- **Styling:** Tailwind CSS + Gradient Effects
- **Icons:** Lucide React
- **HTTP:** Axios
- **AI SDKs:**
  - OpenAI SDK
  - Anthropic SDK
  - Google Generative AI
  - Groq SDK
  - Replicate API

## 🎯 Kullanım

### Metin Mesajı
1. Model seçin (veya otomatik)
2. Mesajınızı yazın
3. Gönder

### Ses Mesajı
1. 🎤 Mikrofon butonuna tıklayın
2. Konuşun
3. Tekrar tıklayın (otomatik metne dönüşecek)
4. Gönder

### Resim Analizi
1. 🖼️ Resim butonuna tıklayın
2. Resim seçin
3. Soru yazın (veya otomatik analiz)
4. Gönder

### Video Görüşme
1. 🎥 Video butonuna tıklayın
2. Kamera/mikrofon izni verin
3. Video kontrollerini kullanın:
   - 📹 Kamera aç/kapat
   - 🎤 Mikrofon aç/kapat
   - 📞 Aramayı sonlandır
4. Karşı taraf ile bağlantı kurun

## 🚀 Dağıtım

### Vercel (Önerilen)
```bash
vercel
```

### Docker
```bash
docker build -t ultra-ai-chatbot .
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-... \
  -e GROQ_API_KEY=gsk-... \
  ultra-ai-chatbot
```

### Railway / Render
1. GitHub'a push
2. Platform'a bağla
3. Environment variables ekle
4. Deploy!

## 🔥 Öne Çıkan Özellikler

### ⚡ Groq - Ultra Hızlı
Groq, LLM inference için optimize edilmiş donanım kullanır:
- **300+ tokens/sn** hız
- Mixtral-8x7B modeli
- Llama 3 desteği
- **ÜCRETSİZ!**

### 🎨 Görsel Tasarım
- Gradient arka planlar
- Glass morphism efektleri
- Smooth transitions
- Professional UI

### 🧠 Akıllı Model Seçimi
Otomatik mod en uygun modeli seçer:
1. Groq (en hızlı varsa)
2. GPT-4 (en güçlü)
3. Claude (akıllı)
4. Gemini (balanced)
5. Ollama (yerel)

## 📊 Model Karşılaştırması

| Model | Hız | Kalite | Maliyet | Özellik |
|-------|-----|--------|---------|---------|
| **GPT-4** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 💰💰💰 | Vision |
| **GPT-3.5** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 💰 | Hızlı |
| **Claude 3** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 💰💰 | Akıllı |
| **Gemini** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 💰 | Vision |
| **Groq** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 🆓 | Ultra Hızlı! |
| **Ollama** | ⭐⭐⭐ | ⭐⭐⭐ | 🆓 | Yerel |

## 🔐 Güvenlik

- API anahtarları `.env.local`'de (git'e eklenmez)
- Server-side API çağrıları
- Rate limiting ready
- Type-safe TypeScript

## 📁 Proje Yapısı

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts       # Ana chat API (çoklu model)
│   │   ├── tts/route.ts        # Text-to-Speech
│   │   ├── stt/route.ts        # Speech-to-Text
│   │   └── vision/route.ts     # Görüntü analizi
│   ├── page.tsx                # Ana UI (gelişmiş)
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global stiller + animations
├── components/                 # React bileşenleri
└── lib/                        # Utility fonksiyonlar
```

## 🎮 Demo Modu

API anahtarı olmadan da çalışır:
- Demo yanıtları verir
- Tüm UI özellikleri aktif
- API ekleyince otomatik çalışır

## 🆘 Sorun Giderme

### "Cannot find module 'openai'"
```bash
npm install
```

### Ses kaydı çalışmıyor
- Mikrofon izni verin
- HTTPS gerekli (localhost'ta sorun yok)

### Ollama bağlanamıyor
```bash
# Ollama çalışıyor mu?
ollama list

# Port kontrolü
curl http://localhost:11434/api/tags
```

### Model yanıt vermiyor
- API anahtarı doğru mu?
- `.env.local` dosyası var mı?
- Sunucuyu yeniden başlatın

## 🎯 Gelecek Özellikler

- [ ] Real-time streaming responses
- [ ] Konuşma geçmişi kaydetme (DB)
- [ ] Kullanıcı hesapları
- [ ] Tema seçenekleri (light mode)
- [ ] Code syntax highlighting
- [ ] Markdown rendering
- [ ] File upload (PDF, DOCX)
- [ ] Multi-language support
- [ ] Mobile app (React Native)

## 💡 İpuçları

1. **Groq kullanın** - En hızlı ve ücretsiz!
2. **Ollama** - İnternet olmadan çalışır
3. **GPT-4 Vision** - Resim analizi için en iyi
4. **Claude** - Uzun metinler için harika
5. **Gemini** - Ücretsiz tier cömert

## 📝 Lisans

MIT License - Özgürce kullanın!

## 🤝 Katkıda Bulunun

Pull request'ler memnuniyetle karşılanır!

## 📞 Destek

Sorularınız için issue açın veya dokümantasyonu okuyun.

---

**Yapımcı:** Professional AI ChatBot  
**Versiyon:** 2.0.0 (Ultra Edition)  
**Durum:** 🟢 Production Ready

**⭐ Başarılar! Harika chatbotlar yapın! 🚀**
