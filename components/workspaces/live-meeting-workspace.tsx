"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowLeft, Video, VideoOff, Mic, MicOff, Phone, Users, MonitorUp, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

interface LiveMeetingWorkspaceProps {
  onBack: () => void
}

interface LiveTranscriptEntry {
  id: string
  speaker: string
  content: string
  timestamp: Date
}

export function LiveMeetingWorkspace({ onBack }: LiveMeetingWorkspaceProps) {
  const [meetingId, setMeetingId] = useState("")
  const [isInMeeting, setIsInMeeting] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [meetingDuration, setMeetingDuration] = useState(0)
  const [liveTranscript, setLiveTranscript] = useState<LiveTranscriptEntry[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const transcriptRef = useRef<HTMLDivElement>(null)

  const sampleTranscripts = [
    { speaker: "You", content: "Good morning everyone, let's get started with today's sync." },
    { speaker: "Alex", content: "Sure, I have some updates on the frontend progress." },
    { speaker: "You", content: "Great, please go ahead Alex." },
    { speaker: "Alex", content: "The new dashboard components are ready for review." },
    { speaker: "Jordan", content: "I'll schedule a code review session for tomorrow." },
  ]

  useEffect(() => {
    if (isInMeeting) {
      timerRef.current = setInterval(() => {
        setMeetingDuration((prev) => prev + 1)
      }, 1000)

      // Simulate live transcription
      let index = 0
      const transcriptInterval = setInterval(() => {
        if (index < sampleTranscripts.length) {
          setLiveTranscript((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              ...sampleTranscripts[index],
              timestamp: new Date(),
            },
          ])
          index++
        }
      }, 3000)

      return () => {
        if (timerRef.current) clearInterval(timerRef.current)
        clearInterval(transcriptInterval)
      }
    }
  }, [isInMeeting])

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
    }
  }, [liveTranscript])

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startMeeting = () => {
    setIsInMeeting(true)
    setMeetingDuration(0)
    setLiveTranscript([])
  }

  const joinMeeting = () => {
    if (meetingId.trim()) {
      setIsInMeeting(true)
      setMeetingDuration(0)
      setLiveTranscript([])
    }
  }

  const endMeeting = () => {
    setIsInMeeting(false)
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  if (isInMeeting) {
    return (
      <div className="flex h-[calc(100vh-3.5rem)] flex-col bg-background">
        {/* Meeting Header */}
        <div className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
          <div className="flex items-center gap-4">
            <Badge variant="destructive" className="animate-pulse gap-1.5">
              <span className="h-2 w-2 rounded-full bg-current" />
              Live
            </Badge>
            <span className="font-mono text-lg font-medium">{formatDuration(meetingDuration)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1.5">
              <Users className="h-3 w-3" />
              3 participants
            </Badge>
          </div>
        </div>

        {/* Meeting Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Video Area */}
          <div className="flex flex-1 flex-col">
            <div className="flex flex-1 items-center justify-center bg-muted/30 p-6">
              <div className="grid max-w-4xl grid-cols-2 gap-4">
                {["You", "Alex", "Jordan"].map((participant, i) => (
                  <div
                    key={participant}
                    className={`relative aspect-video overflow-hidden rounded-xl bg-muted ${
                      i === 0 ? "col-span-2" : ""
                    }`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
                        {participant[0]}
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="secondary" className="bg-background/80 backdrop-blur">
                        {participant}
                        {i === 0 && " (You)"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 border-t border-border bg-card px-6 py-4">
              <Button
                variant={isMuted ? "destructive" : "secondary"}
                size="icon"
                className="h-12 w-12 rounded-full"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
              <Button
                variant={isVideoOn ? "secondary" : "destructive"}
                size="icon"
                className="h-12 w-12 rounded-full"
                onClick={() => setIsVideoOn(!isVideoOn)}
              >
                {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-12 w-12 rounded-full"
              >
                <MonitorUp className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-12 w-12 rounded-full"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                variant="destructive"
                size="icon"
                className="h-12 w-12 rounded-full"
                onClick={endMeeting}
              >
                <Phone className="h-5 w-5 rotate-[135deg]" />
              </Button>
            </div>
          </div>

          {/* Live Transcript Panel */}
          <div className="flex w-80 flex-col border-l border-border bg-card">
            <div className="border-b border-border px-4 py-3">
              <h3 className="font-semibold">Live Transcription</h3>
              <p className="text-xs text-muted-foreground">Real-time meeting transcript</p>
            </div>
            <ScrollArea className="flex-1 p-4" ref={transcriptRef}>
              <div className="space-y-4">
                {liveTranscript.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground">
                    Waiting for speech...
                  </p>
                ) : (
                  liveTranscript.map((entry) => (
                    <div key={entry.id} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-primary">{entry.speaker}</span>
                        <span className="text-xs text-muted-foreground">
                          {entry.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.content}</p>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] p-6">
      <Button
        variant="ghost"
        className="mb-6 gap-2"
        onClick={onBack}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Button>

      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold">Live Meeting</h1>
        <p className="mb-8 text-muted-foreground">
          Join or start a live meeting with real-time transcription
        </p>

        <div className="grid gap-6">
          {/* Start New Meeting */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5 text-primary" />
                Start New Meeting
              </CardTitle>
              <CardDescription>
                Create a new meeting room with AI transcription enabled
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" size="lg" onClick={startMeeting}>
                <Video className="mr-2 h-5 w-5" />
                Start Meeting Now
              </Button>
            </CardContent>
          </Card>

          {/* Join Existing Meeting */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Join Existing Meeting
              </CardTitle>
              <CardDescription>
                Enter a meeting ID to join an ongoing session
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Enter meeting ID (e.g., abc-defg-hij)"
                value={meetingId}
                onChange={(e) => setMeetingId(e.target.value)}
              />
              <Button
                className="w-full"
                variant="outline"
                size="lg"
                onClick={joinMeeting}
                disabled={!meetingId.trim()}
              >
                <Users className="mr-2 h-5 w-5" />
                Join Meeting
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
