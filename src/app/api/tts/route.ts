import { NextRequest, NextResponse } from 'next/server'

// Text-to-Speech endpoint
export async function POST(request: NextRequest) {
  try {
    const { text, voice = 'alloy' } = await request.json()

    // OpenAI TTS kullan
    if (process.env.OPENAI_API_KEY) {
      const OpenAI = (await import('openai')).default
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

      const mp3 = await openai.audio.speech.create({
        model: 'tts-1',
        voice: voice as any,
        input: text,
      })

      const buffer = Buffer.from(await mp3.arrayBuffer())
      
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'audio/mpeg',
          'Content-Length': buffer.length.toString(),
        },
      })
    }

    // Fallback - tarayıcı TTS kullanacak
    return NextResponse.json({ 
      useBrowserTTS: true,
      text 
    })

  } catch (error: any) {
    console.error('[TTS Error]:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
