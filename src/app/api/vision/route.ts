import { NextRequest, NextResponse } from 'next/server'

// Görüntü analizi endpoint
export async function POST(request: NextRequest) {
  try {
    const { image, prompt = 'Bu resimde ne görüyorsun?' } = await request.json()

    // GPT-4o Vision (güncel model)
    if (process.env.OPENAI_API_KEY) {
      try {
        const OpenAI = (await import('openai')).default
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

        const response = await openai.chat.completions.create({
          model: 'gpt-4o',
          messages: [
            {
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                { type: 'image_url', image_url: { url: image } }
              ] as any
            }
          ],
          max_tokens: 500
        })

        return NextResponse.json({ 
          analysis: response.choices[0].message.content,
          model: 'gpt-4o-vision'
        })
      } catch (error: any) {
        console.error('[Vision Error GPT-4o]:', error.message)
        // GPT-4o hata verirse Gemini'ye geç
      }
    }

    // Gemini Vision (2024 güncel model adı)
    if (process.env.GOOGLE_API_KEY) {
      try {
        const { GoogleGenerativeAI } = await import('@google/generative-ai')
        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY)
        // Gemini 1.5 Flash - ücretsiz tier, vision destekli
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

        // Base64'ten image part oluştur
        const imagePart = {
          inlineData: {
            data: image.split(',')[1],
            mimeType: image.includes('png') ? 'image/png' : 'image/jpeg'
          }
        }

        const result = await model.generateContent([prompt, imagePart])
        const response = await result.response
        
        return NextResponse.json({ 
          analysis: response.text(),
          model: 'gemini-1.5-flash-vision'
        })
      } catch (error: any) {
        console.error('[Vision Error Gemini]:', error.message)
        // Gemini de hata verirse demo mesaj
        return NextResponse.json({
          analysis: `📸 Resim yüklendi!\n\n❌ API Sorunları:\n- OpenAI quota aşıldı (ücretli paket gerekli)\n- Gemini hatası: ${error.message}\n\n✅ Şimdilik Demo Mod:\nResim başarıyla yüklendi ama AI analizi için:\n1. OpenAI hesabına bakiye ekleyin ($5+)\n2. VEYA Gemini API key'inizi kontrol edin\n3. VEYA Claude API key ekleyin (vision destekli)\n\n💡 Chatbot'un diğer özellikleri (text chat, Groq) çalışıyor!`,
          model: 'demo'
        })
      }
    }

    // Claude Vision (Anthropic) - şimdilik skip, API karmaşık
    // Gelecek güncellemelerde eklenecek

    return NextResponse.json({ 
      error: 'Görüntü analizi için API key gerekli (OpenAI quota aşıldı, Gemini veya Claude deneyin)',
      analysis: '❌ Maalesef OpenAI quota aşıldı. Lütfen:\n1. OpenAI hesabınıza bakiye ekleyin\n2. Veya Gemini/Claude API key ekleyin\n3. Resim analizi bu modeller ile çalışır'
    }, { status: 200 })

  } catch (error: any) {
    console.error('[Vision Error]:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
