"use client"

import { useState } from "react"
import { Mic, FileText, Video, Upload, Circle, Play, FileUp, File, FileVideo } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"
import { TopNav } from "@/components/layout/top-nav"
import { ModuleCard } from "@/components/modules/module-card"
import { ChatbotAssistant } from "@/components/chatbot/chatbot-assistant"
import { AudioWorkspace } from "@/components/workspaces/audio-workspace"
import { TranscriptWorkspace } from "@/components/workspaces/transcript-workspace"
import { LiveMeetingWorkspace } from "@/components/workspaces/live-meeting-workspace"

type ActiveWorkspace = "home" | "audio" | "transcript" | "live"

export default function Home() {
  const [activeWorkspace, setActiveWorkspace] = useState<ActiveWorkspace>("home")

  const renderContent = () => {
    switch (activeWorkspace) {
      case "audio":
        return <AudioWorkspace onBack={() => setActiveWorkspace("home")} />
      case "transcript":
        return <TranscriptWorkspace onBack={() => setActiveWorkspace("home")} />
      case "live":
        return <LiveMeetingWorkspace onBack={() => setActiveWorkspace("home")} />
      default:
        return (
          <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-6 py-12">
            <div className="mb-12 text-center">
              <h1 className="mb-3 text-balance text-4xl font-bold tracking-tight text-foreground">
                Welcome to AI Meeting Assistant
              </h1>
              <p className="text-pretty text-lg text-muted-foreground">
                Transform your meetings into actionable insights with AI-powered transcription and analysis
              </p>
            </div>

            <div className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
              <ModuleCard
                title="Audio Meeting"
                description="Record or upload audio files for transcription and analysis"
                icon={Mic}
                onClick={() => setActiveWorkspace("audio")}
                options={[
                  { label: "Upload Audio File", onClick: () => setActiveWorkspace("audio") },
                  { label: "Start Recording", onClick: () => setActiveWorkspace("audio") },
                ]}
              />

              <ModuleCard
                title="Transcript Upload"
                description="Upload existing transcripts for processing and insights"
                icon={FileText}
                onClick={() => setActiveWorkspace("transcript")}
                options={[
                  { label: "Upload Text File", onClick: () => setActiveWorkspace("transcript") },
                  { label: "Upload Media File", onClick: () => setActiveWorkspace("transcript") },
                  { label: "Upload Document", onClick: () => setActiveWorkspace("transcript") },
                ]}
              />

              <ModuleCard
                title="Live Meeting"
                description="Join or start a live meeting with real-time transcription"
                icon={Video}
                onClick={() => setActiveWorkspace("live")}
                options={[
                  { label: "Join Meeting", onClick: () => setActiveWorkspace("live") },
                  { label: "Start Live Session", onClick: () => setActiveWorkspace("live") },
                ]}
              />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopNav />
      <main className="pl-16 pt-14">
        {renderContent()}
      </main>
      <ChatbotAssistant />
    </div>
  )
}
