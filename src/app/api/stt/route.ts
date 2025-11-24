import { NextRequest, NextResponse } from 'next/server'

// Speech-to-Text endpoint
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File

    if (!audioFile) {
      return NextResponse.json({ error: 'Ses dosyası bulunamadı' }, { status: 400 })
    }

    // OpenAI Whisper kullan
    if (process.env.OPENAI_API_KEY) {
      const OpenAI = (await import('openai')).default
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

      const transcription = await openai.audio.transcriptions.create({
        file: audioFile,
        model: 'whisper-1',
        language: 'tr', // Türkçe
      })

      return NextResponse.json({ 
        text: transcription.text,
        model: 'whisper-1'
      })
    }

    return NextResponse.json({ 
      error: 'OpenAI API key gerekli',
      text: ''
    }, { status: 400 })

  } catch (error: any) {
    console.error('[STT Error]:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
