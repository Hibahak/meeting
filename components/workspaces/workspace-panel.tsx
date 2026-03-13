"use client"

import { useState } from "react"
import { ArrowLeft, Sparkles, ListTodo, KanbanSquare, FolderTree, GitBranch, Zap, Edit3, Plus, Check, X, ChevronDown, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

interface WorkspacePanelProps {
  onBack: () => void
  title: string
}

interface Task {
  id: string
  title: string
  status: "pending" | "in-progress" | "completed"
  category: "development" | "media" | "documentation" | "floating"
  isChecked: boolean
}

interface AutomationAction {
  id: string
  type: string
  description: string
  status: "pending" | "approved" | "rejected"
}

export function WorkspacePanel({ onBack, title }: WorkspacePanelProps) {
  const [meetingSummary, setMeetingSummary] = useState(
    `## Meeting Summary

**Date:** March 13, 2026
**Participants:** John, Sarah, Mike

### Key Discussion Points

1. **Dashboard Redesign** - Sarah completed the new dashboard design. A review meeting needs to be scheduled.

2. **API Integration** - Mike reported 80% completion on API integration. Backend team assistance required for authentication flow.

3. **Next Steps** - Follow-up meeting scheduled for Thursday to review all progress.

### Decisions Made

- Dashboard review to be conducted before end of week
- Backend team to prioritize authentication support
- Documentation to be updated post-implementation`
  )
  const [isEditingSummary, setIsEditingSummary] = useState(false)

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Schedule dashboard review meeting", status: "pending", category: "floating", isChecked: false },
    { id: "2", title: "Complete API authentication flow", status: "in-progress", category: "development", isChecked: false },
    { id: "3", title: "Update project documentation", status: "pending", category: "documentation", isChecked: false },
    { id: "4", title: "Create demo video for stakeholders", status: "pending", category: "media", isChecked: false },
    { id: "5", title: "Deploy dashboard to staging", status: "in-progress", category: "development", isChecked: false },
    { id: "6", title: "Review authentication security", status: "completed", category: "development", isChecked: true },
  ])

  const [automations, setAutomations] = useState<AutomationAction[]>([
    { id: "1", type: "Email", description: "Send meeting summary to john@example.com", status: "pending" },
    { id: "2", type: "Spreadsheet", description: "Add tasks to project tracker spreadsheet", status: "pending" },
    { id: "3", type: "Calendar", description: "Schedule follow-up meeting for Thursday 2PM", status: "pending" },
  ])

  const [newTask, setNewTask] = useState("")
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["development", "media", "documentation", "floating"])

  const toggleTaskStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === taskId) {
          const newStatus = task.status === "completed" ? "pending" : "completed"
          return { ...task, status: newStatus, isChecked: newStatus === "completed" }
        }
        return task
      })
    )
  }

  const addTask = () => {
    if (newTask.trim()) {
      setTasks((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          title: newTask,
          status: "pending",
          category: "floating",
          isChecked: false,
        },
      ])
      setNewTask("")
    }
  }

  const handleAutomation = (id: string, approved: boolean) => {
    setAutomations((prev) =>
      prev.map((action) =>
        action.id === id ? { ...action, status: approved ? "approved" : "rejected" } : action
      )
    )
  }

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const getTasksByCategory = (category: Task["category"]) =>
    tasks.filter((task) => task.category === category)

  const getTasksByStatus = (status: Task["status"]) =>
    tasks.filter((task) => task.status === status)

  const categoryLabels = {
    development: "Development",
    media: "Media",
    documentation: "Documentation",
    floating: "Floating Tasks",
  }

  const categoryColors = {
    development: "bg-blue-500/10 text-blue-600 border-blue-200",
    media: "bg-amber-500/10 text-amber-600 border-amber-200",
    documentation: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    floating: "bg-slate-500/10 text-slate-600 border-slate-200",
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

      <div className="mb-6">
        <h1 className="mb-2 text-3xl font-bold">{title}</h1>
        <p className="text-muted-foreground">
          AI-generated insights and action items from your meeting
        </p>
      </div>

      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-5">
          <TabsTrigger value="insights" className="gap-2">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Insights</span>
          </TabsTrigger>
          <TabsTrigger value="actions" className="gap-2">
            <ListTodo className="h-4 w-4" />
            <span className="hidden sm:inline">Actions</span>
          </TabsTrigger>
          <TabsTrigger value="tracking" className="gap-2">
            <KanbanSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Tracking</span>
          </TabsTrigger>
          <TabsTrigger value="categories" className="gap-2">
            <FolderTree className="h-4 w-4" />
            <span className="hidden sm:inline">Categories</span>
          </TabsTrigger>
          <TabsTrigger value="automation" className="gap-2">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Automation</span>
          </TabsTrigger>
        </TabsList>

        {/* Meeting Insights Tab */}
        <TabsContent value="insights">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Meeting Insights
                </CardTitle>
                <CardDescription>
                  AI-generated summary of your meeting
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditingSummary(!isEditingSummary)}
              >
                <Edit3 className="mr-2 h-4 w-4" />
                {isEditingSummary ? "Preview" : "Edit"}
              </Button>
            </CardHeader>
            <CardContent>
              {isEditingSummary ? (
                <Textarea
                  value={meetingSummary}
                  onChange={(e) => setMeetingSummary(e.target.value)}
                  className="min-h-[400px] font-mono text-sm"
                />
              ) : (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <div className="rounded-lg bg-muted/50 p-6">
                    {meetingSummary.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        return <h2 key={i} className="mb-4 text-xl font-bold">{line.replace("## ", "")}</h2>
                      }
                      if (line.startsWith("### ")) {
                        return <h3 key={i} className="mb-3 mt-6 text-lg font-semibold">{line.replace("### ", "")}</h3>
                      }
                      if (line.startsWith("**") && line.endsWith("**")) {
                        return <p key={i} className="font-medium">{line.replace(/\*\*/g, "")}</p>
                      }
                      if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ")) {
                        return <p key={i} className="ml-4">{line}</p>
                      }
                      if (line.startsWith("- ")) {
                        return <p key={i} className="ml-4 flex items-start gap-2"><span className="text-primary">•</span>{line.replace("- ", "")}</p>
                      }
                      if (line.trim()) {
                        return <p key={i} className="text-muted-foreground">{line}</p>
                      }
                      return <br key={i} />
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Action Items Tab */}
        <TabsContent value="actions">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ListTodo className="h-5 w-5 text-primary" />
                Action Items
              </CardTitle>
              <CardDescription>
                Tasks extracted from your meeting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a new task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                />
                <Button onClick={addTask}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add
                </Button>
              </div>
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-3 rounded-lg border border-border/50 p-3 transition-colors hover:bg-muted/50 ${
                        task.status === "completed" ? "opacity-60" : ""
                      }`}
                    >
                      <Checkbox
                        checked={task.isChecked}
                        onCheckedChange={() => toggleTaskStatus(task.id)}
                      />
                      <span
                        className={`flex-1 ${
                          task.status === "completed" ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {task.title}
                      </span>
                      <Badge
                        variant="outline"
                        className={categoryColors[task.category]}
                      >
                        {categoryLabels[task.category]}
                      </Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Task Tracking Tab */}
        <TabsContent value="tracking">
          <div className="grid gap-6 md:grid-cols-3">
            {(["pending", "in-progress", "completed"] as const).map((status) => (
              <Card key={status} className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between text-base">
                    <span className="capitalize">{status.replace("-", " ")}</span>
                    <Badge variant="secondary">{getTasksByStatus(status).length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[350px]">
                    <div className="space-y-2">
                      {getTasksByStatus(status).map((task) => (
                        <div
                          key={task.id}
                          className="rounded-lg border border-border/50 bg-muted/30 p-3"
                        >
                          <p className="mb-2 text-sm">{task.title}</p>
                          <Badge
                            variant="outline"
                            className={`text-xs ${categoryColors[task.category]}`}
                          >
                            {categoryLabels[task.category]}
                          </Badge>
                        </div>
                      ))}
                      {getTasksByStatus(status).length === 0 && (
                        <p className="text-center text-sm text-muted-foreground py-8">
                          No tasks
                        </p>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderTree className="h-5 w-5 text-primary" />
                Task Categories
              </CardTitle>
              <CardDescription>
                Tasks organized by category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(Object.keys(categoryLabels) as Array<keyof typeof categoryLabels>).map(
                  (category) => {
                    const categoryTasks = getTasksByCategory(category)
                    const isExpanded = expandedCategories.includes(category)

                    return (
                      <div key={category} className="rounded-lg border border-border/50">
                        <button
                          onClick={() => toggleCategory(category)}
                          className="flex w-full items-center justify-between p-4 text-left hover:bg-muted/50"
                        >
                          <div className="flex items-center gap-3">
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span className="font-medium">{categoryLabels[category]}</span>
                            <Badge variant="secondary">{categoryTasks.length}</Badge>
                          </div>
                        </button>
                        {isExpanded && categoryTasks.length > 0 && (
                          <div className="border-t border-border/50 p-4 pt-2">
                            <div className="space-y-2">
                              {categoryTasks.map((task) => (
                                <div
                                  key={task.id}
                                  className="flex items-center gap-3 rounded-lg bg-muted/30 p-3"
                                >
                                  <Checkbox
                                    checked={task.isChecked}
                                    onCheckedChange={() => toggleTaskStatus(task.id)}
                                  />
                                  <span
                                    className={
                                      task.status === "completed"
                                        ? "line-through text-muted-foreground"
                                        : ""
                                    }
                                  >
                                    {task.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  }
                )}
              </div>
            </CardContent>
          </Card>

          {/* Flowchart */}
          <Card className="mt-6 border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-primary" />
                Decision Flowchart
              </CardTitle>
              <CardDescription>
                Visual representation of meeting decisions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4 py-8">
                <div className="rounded-lg border-2 border-primary bg-primary/10 px-6 py-3 text-center font-medium">
                  Meeting Start
                </div>
                <div className="h-8 w-0.5 bg-border" />
                <div className="rounded-lg border border-border bg-card px-6 py-3 text-center">
                  Dashboard Review Needed?
                </div>
                <div className="flex items-center gap-12">
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-sm text-muted-foreground">Yes</span>
                    <div className="h-6 w-0.5 bg-border" />
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-center text-sm">
                      Schedule Review
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-sm text-muted-foreground">No</span>
                    <div className="h-6 w-0.5 bg-border" />
                    <div className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-center text-sm">
                      Continue Development
                    </div>
                  </div>
                </div>
                <div className="h-8 w-0.5 bg-border" />
                <div className="rounded-lg border border-border bg-card px-6 py-3 text-center">
                  API Auth Complete?
                </div>
                <div className="flex items-center gap-12">
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-sm text-muted-foreground">Yes</span>
                    <div className="h-6 w-0.5 bg-border" />
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-center text-sm">
                      Deploy to Staging
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-sm text-muted-foreground">No</span>
                    <div className="h-6 w-0.5 bg-border" />
                    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm">
                      Request Backend Help
                    </div>
                  </div>
                </div>
                <div className="h-8 w-0.5 bg-border" />
                <div className="rounded-lg border-2 border-primary bg-primary/10 px-6 py-3 text-center font-medium">
                  Follow-up Thursday
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Automation Tab */}
        <TabsContent value="automation">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Task Automation
              </CardTitle>
              <CardDescription>
                AI-detected actions requiring your approval
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {automations.map((action) => (
                  <div
                    key={action.id}
                    className={`flex items-center justify-between rounded-lg border p-4 ${
                      action.status === "approved"
                        ? "border-emerald-200 bg-emerald-50"
                        : action.status === "rejected"
                        ? "border-destructive/20 bg-destructive/5"
                        : "border-border/50 bg-card"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{action.type}</p>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                    {action.status === "pending" ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                          onClick={() => handleAutomation(action.id, true)}
                        >
                          <Check className="mr-1 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-destructive/30 text-destructive hover:bg-destructive/5"
                          onClick={() => handleAutomation(action.id, false)}
                        >
                          <X className="mr-1 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    ) : (
                      <Badge
                        variant={action.status === "approved" ? "default" : "destructive"}
                        className={
                          action.status === "approved"
                            ? "bg-emerald-500"
                            : ""
                        }
                      >
                        {action.status === "approved" ? "Approved" : "Rejected"}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
