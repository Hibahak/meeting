"use client"

import { useState, useRef } from "react"
import { ArrowLeft, Upload, FileText, File, FileVideo, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { WorkspacePanel } from "@/components/workspaces/workspace-panel"

interface TranscriptWorkspaceProps {
  onBack: () => void
}

interface TranscriptEntry {
  id: string
  speaker: string
  timestamp: string
  content: string
}

export function TranscriptWorkspace({ onBack }: TranscriptWorkspaceProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showWorkspace, setShowWorkspace] = useState(false)
  const [transcriptEntries, setTranscriptEntries] = useState<TranscriptEntry[]>([
    {
      id: "1",
      speaker: "John",
      timestamp: "00:00:15",
      content: "Welcome everyone to our weekly standup. Let's go around and share updates.",
    },
    {
      id: "2",
      speaker: "Sarah",
      timestamp: "00:00:35",
      content: "I've completed the dashboard redesign. We need to schedule a review meeting.",
    },
    {
      id: "3",
      speaker: "Mike",
      timestamp: "00:01:02",
      content: "The API integration is 80% done. I'll need help from the backend team to finalize the authentication flow.",
    },
    {
      id: "4",
      speaker: "John",
      timestamp: "00:01:45",
      content: "Great progress! Let's schedule a follow-up meeting for Thursday to review everything.",
    },
  ])
  const [editingEntry, setEditingEntry] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      setIsProcessing(true)
      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false)
        setShowWorkspace(true)
      }, 1500)
    }
  }

  const startEditing = (entry: TranscriptEntry) => {
    setEditingEntry(entry.id)
    setEditContent(entry.content)
  }

  const saveEdit = (id: string) => {
    setTranscriptEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, content: editContent } : entry
      )
    )
    setEditingEntry(null)
  }

  if (showWorkspace) {
    return <WorkspacePanel onBack={onBack} title="Transcript Analysis" />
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

      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold">Transcript Upload</h1>
        <p className="mb-8 text-muted-foreground">
          Upload existing transcripts for processing and insights
        </p>

        <Tabs defaultValue="text" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="text" className="gap-2">
              <FileText className="h-4 w-4" />
              Text
            </TabsTrigger>
            <TabsTrigger value="media" className="gap-2">
              <FileVideo className="h-4 w-4" />
              Media
            </TabsTrigger>
            <TabsTrigger value="document" className="gap-2">
              <File className="h-4 w-4" />
              Document
            </TabsTrigger>
          </TabsList>

          <TabsContent value="text">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Upload Text File</CardTitle>
                <CardDescription>
                  Upload .txt, .srt, or .vtt files
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.srt,.vtt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div
                  className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/50 hover:bg-muted/50"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mb-2 h-8 w-8 animate-spin text-primary" />
                      <p className="text-sm text-muted-foreground">Processing file...</p>
                    </>
                  ) : (
                    <>
                      <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Drag & drop or click to upload
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Supports TXT, SRT, VTT files
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="media">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Upload Media File</CardTitle>
                <CardDescription>
                  Upload video or audio files with embedded captions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/50 hover:bg-muted/50"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FileVideo className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop or click to upload
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports MP4, WebM, MP3 files
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="document">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Upload Document</CardTitle>
                <CardDescription>
                  Upload documents containing meeting notes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border transition-colors hover:border-primary/50 hover:bg-muted/50"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <File className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop or click to upload
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports PDF, DOCX, MD files
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Demo Transcript Viewer */}
        <Card className="mt-8 border-border/50">
          <CardHeader>
            <CardTitle>Sample Transcript</CardTitle>
            <CardDescription>
              Preview of transcript format - click any entry to edit
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] rounded-lg border border-border p-4">
              <div className="space-y-4">
                {transcriptEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="group rounded-lg p-3 transition-colors hover:bg-muted/50"
                  >
                    <div className="mb-1 flex items-center gap-3">
                      <span className="font-medium text-primary">{entry.speaker}</span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {entry.timestamp}
                      </span>
                    </div>
                    {editingEntry === entry.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="min-h-[80px]"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => saveEdit(entry.id)}>
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingEntry(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p
                        className="cursor-pointer text-muted-foreground"
                        onClick={() => startEditing(entry)}
                      >
                        {entry.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => setShowWorkspace(true)}>
                Process Transcript
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
