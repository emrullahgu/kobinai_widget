import { NextRequest, NextResponse } from 'next/server'

// KOBİNERJİ Şirket Bilgileri
const SITE_INFO = {
  company_name: "KOBİNERJİ",
  services: [
    "Serbest Müşavir Mühendislik (Trafo işletme sorumluluğu, enerji verimliliği danışmanlığı)",
    "İnsan Kaynakları Danışmanlık (işe alım, sözleşme yönetimi, özlük dosyaları)",
    "Lojistik ve Taşımacılık (hafriyat, inşaat taşımacılığı)",
    "İnşaat ve Hafriyat Çözümleri",
    "Yenilenebilir Enerji Ürünleri (LED aydınlatma, solar paneller)"
  ],
  phone: "+90 535 714 52 88",
  email: "info@kobinerji.com",
  location: "Kemalpaşa OSB Mahallesi, Gazi Bulvarı, No:177, D:19, İzmir, 35170",
  website: "www.kobinerji.com"
}

// Sadece ücretsiz modeller
let Groq: any
let Anthropic: any

async function loadProviders() {
  if (!Groq && process.env.GROQ_API_KEY) {
    try {
      const groqModule = await import('groq-sdk')
      Groq = groqModule.default
    } catch (e) {
      console.log('[Groq] SDK yüklenemedi')
    }
  }
  if (!Anthropic && process.env.ANTHROPIC_API_KEY) {
    try {
      const anthropicModule = await import('@anthropic-ai/sdk')
      Anthropic = anthropicModule.default
    } catch (e) {
      console.log('[Claude] SDK yüklenemedi')
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, model = 'auto', history = [] } = await request.json()
    await loadProviders()

    let selectedModel = model || 'groq'
    let reply = ''

    console.log(`[AI] İstenen model: ${selectedModel}`)

    // FALLBACK SİSTEMİ: Claude → Groq → Ollama → Basit Cevaplar
    try {
      if (Anthropic && process.env.ANTHROPIC_API_KEY) {
        console.log('[Fallback] Claude deneniyor...')
        reply = await callClaude(message, history)
        selectedModel = 'claude'
      } else {
        throw new Error('Claude kullanılamıyor')
      }
    } catch (claudeError) {
      console.log('[Fallback] Claude başarısız, Groq deneniyor...')
      try {
        if (Groq && process.env.GROQ_API_KEY) {
          reply = await callGroq(message, history)
          selectedModel = 'groq'
        } else {
          throw new Error('Groq kullanılamıyor')
        }
      } catch (groqError) {
        console.log('[Fallback] Groq başarısız, Ollama deneniyor...')
        try {
          reply = await callOllama(message, history)
          selectedModel = 'ollama'
        } catch (ollamaError) {
          console.log('[Fallback] Ollama başarısız, basit cevaplar kullanılıyor...')
          reply = getSimpleResponse(message)
          selectedModel = 'basit-cevaplar'
        }
      }
    }

    return NextResponse.json({ 
      reply,
      model: selectedModel,
      timestamp: new Date().toISOString()
    })

  } catch (error: any) {
    console.error('[AI Error]:', error)
    // Son çare olarak basit cevap sistemi
    return NextResponse.json({ 
      reply: getSimpleResponse(error.message || 'Bir hata oluştu'),
      model: 'fallback',
      timestamp: new Date().toISOString()
    })
  }
}

async function callClaude(message: string, history: any[]) {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  const systemPrompt = `Sen KOBİNERJİ'nin yapay zeka asistanısın.

ŞİRKET: ${SITE_INFO.company_name}
HİZMETLER: ${SITE_INFO.services.join(', ')}
İLETİŞİM: ${SITE_INFO.phone} | ${SITE_INFO.email}

Samimi, kısa ve yardımsever ol. Türkçe konuş.`

  const response = await client.messages.create({
    model: 'claude-3-haiku-20240307',
    max_tokens: 500,
    temperature: 0.7,
    system: systemPrompt,
    messages: [
      ...history.slice(-6).map((m: any) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      })),
      { role: 'user', content: message }
    ]
  })

  return response.content[0].text || 'Yanıt alınamadı.'
}

async function callOllama(message: string, history: any[]) {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral',
      prompt: message,
      stream: false
    }),
  })

  if (!response.ok) {
    throw new Error('Ollama bağlantı hatası')
  }

  const result = await response.json()
  return result.response
}

async function callGroq(message: string, history: any[]) {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

  const systemPrompt = `Sen KOBİNERJİ'nin yapay zeka asistanısın. Emrullah Günay tarafından geliştirildin.

ŞİRKET: ${SITE_INFO.company_name}
HİZMETLER: ${SITE_INFO.services.join(', ')}
İLETİŞİM: ${SITE_INFO.phone} | ${SITE_INFO.email}
WEB: ${SITE_INFO.website}

Samimi, profesyonel ve yardımsever ol. Kısa cevaplar ver (max 5-6 cümle). Türkçe konuş.`

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      ...history.slice(-10).map((m: any) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      })),
      { role: 'user', content: message }
    ],
    temperature: 0.7,
    max_tokens: 1024
  })

  return response.choices[0].message.content || 'Yanıt alınamadı.'
}

// KURAL TABANLI YEDEK CEVAP SİSTEMİ
function getSimpleResponse(message: string): string {
  const msgLower = message.toLowerCase()

  // Selamlaşma
  if (/merhaba|selam|hello|hi|hey|günaydın|iyi günler/i.test(msgLower)) {
    return `🔋 Merhaba! Ben KobinAI, Kobinerji'nin yapay zeka asistanıyım.\n\nSize nasıl yardımcı olabilirim?\n\n• ☀️ Güneş Enerjisi (GES)\n• ⚡ Elektrik & Trafo Hizmetleri\n• 💡 LED Aydınlatma\n• 🔧 Mühendislik Danışmanlığı\n\n📞 ${SITE_INFO.phone}`
  }

  // GES / Solar / Güneş Enerjisi
  if (/ges|güneş|solar|panel|fotovolta/i.test(msgLower)) {
    return `☀️ **Güneş Enerjisi Sistemleri (GES)**\n\nKobinerji olarak solar panel kurulumu ve enerji verimliliği danışmanlığı sunuyoruz.\n\n✅ Elektrik faturanızı azaltır\n✅ Çevre dostu enerji\n✅ Ücretsiz keşif\n\n📞 ${SITE_INFO.phone}\n📧 ${SITE_INFO.email}`
  }

  // Fiyat / Teklif
  if (/fiyat|ücret|teklif|maliyet|ne kadar/i.test(msgLower)) {
    return `💰 **Fiyat Teklifi**\n\nSize özel detaylı fiyat teklifi hazırlıyoruz!\n\nÜcretsiz keşif ve analiz için:\n📞 ${SITE_INFO.phone}\n📧 ${SITE_INFO.email}`
  }

  // Hizmetler
  if (/hizmet|neler|ne yapıyor|alan/i.test(msgLower)) {
    return `🔧 **Kobinerji Hizmetleri:**\n\n${SITE_INFO.services.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n📍 ${SITE_INFO.location}\n📞 ${SITE_INFO.phone}`
  }

  // İletişim
  if (/iletişim|adres|telefon|email|nerede/i.test(msgLower)) {
    return `📍 **İletişim Bilgileri**\n\n**Adres:** ${SITE_INFO.location}\n**Telefon:** ${SITE_INFO.phone}\n**Email:** ${SITE_INFO.email}\n**Web:** ${SITE_INFO.website}\n\nBizi arayın veya ziyaret edin!`
  }

  // Trafo / Elektrik
  if (/trafo|elektrik|mühendis/i.test(msgLower)) {
    return `⚡ **Mühendislik Hizmetleri**\n\n• Trafo işletme sorumluluğu\n• Enerji verimliliği danışmanlığı\n• Elektrik projelerinde müşavirlik\n\n📞 ${SITE_INFO.phone}`
  }

  // LED / Aydınlatma
  if (/led|aydınlatma|lamba|ışık/i.test(msgLower)) {
    return `💡 **LED Aydınlatma**\n\nEnerji tasarruflu LED sistemleri:\n\n✅ %80 daha az enerji\n✅ Uzun ömür\n✅ Düşük bakım maliyeti\n\n📞 ${SITE_INFO.phone}`
  }

  // Varsayılan
  return `Size nasıl yardımcı olabilirim?\n\n**Konular:**\n☀️ GES & Solar Enerji\n💡 LED Aydınlatma\n⚡ Trafo & Elektrik\n🔧 Mühendislik\n\n📞 ${SITE_INFO.phone}\n🌐 ${SITE_INFO.website}`
}
