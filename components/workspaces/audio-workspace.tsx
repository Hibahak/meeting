"use client"

import { useState, useRef } from "react"
import { ArrowLeft, Upload, Mic, Square, Play, Pause, FileAudio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { WorkspacePanel } from "@/components/workspaces/workspace-panel"

interface AudioWorkspaceProps {
  onBack: () => void
}

export function AudioWorkspace({ onBack }: AudioWorkspaceProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isProcessed, setIsProcessed] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1)
    }, 1000)
  }

  const stopRecording = () => {
    setIsRecording(false)
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    // Simulate a recorded file
    setAudioFile(new File([""], "recording.wav", { type: "audio/wav" }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAudioFile(file)
    }
  }

  const processAudio = () => {
    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      setIsProcessed(true)
    }, 2000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  if (isProcessed) {
    return <WorkspacePanel onBack={onBack} title="Audio Meeting Analysis" />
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

      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-3xl font-bold">Audio Meeting</h1>
        <p className="mb-8 text-muted-foreground">
          Record or upload audio files for transcription and analysis
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Recording Card */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-primary" />
                Record Audio
              </CardTitle>
              <CardDescription>
                Start a new recording session
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex h-32 flex-col items-center justify-center rounded-xl bg-muted/50">
                {isRecording ? (
                  <>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-3 w-3 animate-pulse rounded-full bg-destructive" />
                      <span className="text-2xl font-mono font-semibold">
                        {formatTime(recordingTime)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Recording in progress...</p>
                  </>
                ) : (
                  <>
                    <Mic className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to start recording</p>
                  </>
                )}
              </div>
              <Button
                className="w-full"
                variant={isRecording ? "destructive" : "default"}
                onClick={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? (
                  <>
                    <Square className="mr-2 h-4 w-4" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="mr-2 h-4 w-4" />
                    Start Recording
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Upload Card */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Upload Audio
              </CardTitle>
              <CardDescription>
                Upload an existing audio file
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div
                className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/50 hover:bg-muted/50"
                onClick={() => fileInputRef.current?.click()}
              >
                {audioFile ? (
                  <>
                    <FileAudio className="mb-2 h-8 w-8 text-primary" />
                    <p className="text-sm font-medium">{audioFile.name}</p>
                    <p className="text-xs text-muted-foreground">Click to change</p>
                  </>
                ) : (
                  <>
                    <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Drag & drop or click to upload
                    </p>
                  </>
                )}
              </div>
              <Button
                className="w-full"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mr-2 h-4 w-4" />
                Choose File
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Process Button */}
        {audioFile && (
          <Card className="mt-6 border-primary/20 bg-primary/5">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <FileAudio className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{audioFile.name}</p>
                  <p className="text-sm text-muted-foreground">Ready to process</p>
                </div>
              </div>
              <Button onClick={processAudio} disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Process Meeting
                  </>
                )}
              </Button>
            </CardContent>
            {isProcessing && (
              <div className="px-6 pb-6">
                <Progress value={66} className="h-2" />
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  Transcribing audio...
                </p>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}
