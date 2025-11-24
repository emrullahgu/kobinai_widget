import { NextRequest, NextResponse } from 'next/server'

// Video call signaling endpoint
// WebRTC için signaling server görevi görür

const activeCalls = new Map<string, any>()

export async function POST(request: NextRequest) {
  try {
    const { action, roomId, data } = await request.json()

    switch (action) {
      case 'create-room':
        const newRoomId = Math.random().toString(36).substring(7)
        activeCalls.set(newRoomId, {
          created: new Date(),
          peers: [],
          offers: [],
          answers: []
        })
        return NextResponse.json({ roomId: newRoomId })

      case 'join-room':
        if (!activeCalls.has(roomId)) {
          return NextResponse.json({ error: 'Room not found' }, { status: 404 })
        }
        const room = activeCalls.get(roomId)
        room.peers.push(data.peerId)
        return NextResponse.json({ success: true, peers: room.peers })

      case 'signal':
        if (!activeCalls.has(roomId)) {
          return NextResponse.json({ error: 'Room not found' }, { status: 404 })
        }
        const signalRoom = activeCalls.get(roomId)
        if (data.type === 'offer') {
          signalRoom.offers.push(data)
        } else if (data.type === 'answer') {
          signalRoom.answers.push(data)
        }
        return NextResponse.json({ success: true })

      case 'get-signals':
        if (!activeCalls.has(roomId)) {
          return NextResponse.json({ error: 'Room not found' }, { status: 404 })
        }
        const getRoom = activeCalls.get(roomId)
        return NextResponse.json({
          offers: getRoom.offers,
          answers: getRoom.answers
        })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error: any) {
    console.error('[Video Call Error]:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  // Active rooms listesi
  const rooms = Array.from(activeCalls.entries()).map(([id, data]) => ({
    id,
    peers: data.peers.length,
    created: data.created
  }))
  
  return NextResponse.json({ rooms })
}
