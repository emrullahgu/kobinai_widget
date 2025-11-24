'use client'

import { useEffect, useRef, useState } from 'react'
import { Video, VideoOff, Mic, MicOff, PhoneOff, X } from 'lucide-react'

interface VideoCallProps {
  isOpen: boolean
  onClose: () => void
  roomId?: string
}

export default function VideoCall({ isOpen, onClose, roomId }: VideoCallProps) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected')
  
  const localVideoRef = useRef<HTMLVideoElement>(null)
  const remoteVideoRef = useRef<HTMLVideoElement>(null)
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null)

  useEffect(() => {
    if (isOpen) {
      initializeCall()
    } else {
      cleanup()
    }

    return () => cleanup()
  }, [isOpen])

  const initializeCall = async () => {
    try {
      setConnectionStatus('connecting')

      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true
      })

      setLocalStream(stream)
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream
      }

      // Create peer connection
      const configuration = {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' }
        ]
      }

      const peerConnection = new RTCPeerConnection(configuration)
      peerConnectionRef.current = peerConnection

      // Add local stream tracks
      stream.getTracks().forEach(track => {
        peerConnection.addTrack(track, stream)
      })

      // Handle remote stream
      peerConnection.ontrack = (event) => {
        const [remoteStream] = event.streams
        setRemoteStream(remoteStream)
        
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = remoteStream
        }
        
        setConnectionStatus('connected')
      }

      // Handle ICE candidates
      peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          // Send candidate to signaling server
          console.log('ICE candidate:', event.candidate)
        }
      }

      // Handle connection state
      peerConnection.onconnectionstatechange = () => {
        console.log('Connection state:', peerConnection.connectionState)
        if (peerConnection.connectionState === 'connected') {
          setConnectionStatus('connected')
        } else if (peerConnection.connectionState === 'disconnected' || 
                   peerConnection.connectionState === 'failed') {
          setConnectionStatus('disconnected')
        }
      }

    } catch (error) {
      console.error('Error initializing call:', error)
      alert('Kamera/mikrofon erişimi reddedildi!')
      onClose()
    }
  }

  const toggleVideo = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
        setVideoEnabled(videoTrack.enabled)
      }
    }
  }

  const toggleAudio = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
        setAudioEnabled(audioTrack.enabled)
      }
    }
  }

  const endCall = () => {
    cleanup()
    onClose()
  }

  const cleanup = () => {
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop())
      setLocalStream(null)
    }

    if (peerConnectionRef.current) {
      peerConnectionRef.current.close()
      peerConnectionRef.current = null
    }

    setRemoteStream(null)
    setConnectionStatus('disconnected')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Connection status */}
      <div className="absolute top-4 left-4 px-4 py-2 bg-slate-800/90 backdrop-blur rounded-lg">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${
            connectionStatus === 'connected' ? 'bg-green-500' : 
            connectionStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' : 
            'bg-red-500'
          }`} />
          <span className="text-white text-sm font-medium">
            {connectionStatus === 'connected' ? 'Bağlandı' :
             connectionStatus === 'connecting' ? 'Bağlanıyor...' :
             'Bağlantı Yok'}
          </span>
        </div>
      </div>

      <div className="w-full h-full flex flex-col p-4 gap-4">
        {/* Remote video (main) */}
        <div className="flex-1 relative bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
          {remoteStream ? (
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <Video className="w-24 h-24 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">Karşı taraf bekleniyor...</p>
              </div>
            </div>
          )}
          
          {/* Local video (picture-in-picture) */}
          <div className="absolute bottom-4 right-4 w-64 h-48 bg-slate-800 rounded-lg overflow-hidden shadow-xl border-2 border-white/20">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {!videoEnabled && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                <VideoOff className="w-12 h-12 text-slate-400" />
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={toggleVideo}
            className={`p-4 rounded-full transition shadow-lg ${
              videoEnabled 
                ? 'bg-slate-700 hover:bg-slate-600' 
                : 'bg-red-600 hover:bg-red-700'
            }`}
            title={videoEnabled ? 'Videoyu Kapat' : 'Videoyu Aç'}
          >
            {videoEnabled ? (
              <Video className="w-6 h-6 text-white" />
            ) : (
              <VideoOff className="w-6 h-6 text-white" />
            )}
          </button>

          <button
            onClick={toggleAudio}
            className={`p-4 rounded-full transition shadow-lg ${
              audioEnabled 
                ? 'bg-slate-700 hover:bg-slate-600' 
                : 'bg-red-600 hover:bg-red-700'
            }`}
            title={audioEnabled ? 'Mikrofonu Kapat' : 'Mikrofonu Aç'}
          >
            {audioEnabled ? (
              <Mic className="w-6 h-6 text-white" />
            ) : (
              <MicOff className="w-6 h-6 text-white" />
            )}
          </button>

          <button
            onClick={endCall}
            className="p-4 rounded-full bg-red-600 hover:bg-red-700 transition shadow-lg"
            title="Aramayı Sonlandır"
          >
            <PhoneOff className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
