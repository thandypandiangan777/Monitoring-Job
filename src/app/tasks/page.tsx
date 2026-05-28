"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Search, Plus, Filter, Bot, Sparkles, ClipboardCheck, ChevronRight, Loader2 } from "lucide-react"
import { generateAIMaintenanceSummary } from "@/ai/flows/ai-maintenance-summary-generation"
import { toast } from "@/hooks/use-toast"

const mockCompletedTasks = [
  { 
    id: "TASK-881", 
    asset: "Main Distribution Board (MDB-01)", 
    date: "Oct 24, 2023", 
    technician: "Sarah Connor",
    notes: "Voltage levels within nominal range (230V). Thermography showed a hot spot on the main breaker terminal L2. Recommended tightening bolts and cleaning oxidation."
  },
  { 
    id: "TASK-880", 
    asset: "UPS Backup Battery Rack 4", 
    date: "Oct 23, 2023", 
    technician: "Kyle Reese",
    notes: "Battery health test completed. Cells 4 and 12 showing signs of sulfation. Capacitance reduced to 85%. Recommend replacement of failed units within 3 months."
  }
]

export default function TasksPage() {
  const [selectedTask, setSelectedTask] = useState<typeof mockCompletedTasks[0] | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [summary, setSummary] = useState<string | null>(null)

  const handleGenerateSummary = async () => {
    if (!selectedTask) return
    setIsGenerating(true)
    try {
      const result = await generateAIMaintenanceSummary({
        technicianNotes: selectedTask.notes
      })
      setSummary(result.executiveSummary)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not generate summary at this time."
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-white">Maintenance Operations</h1>
            <p className="text-muted-foreground mt-1">Manage, analyze, and track technician reports.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-border bg-card/50">
              <Filter className="h-4 w-4 mr-2" /> Filter
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" /> New Assignment
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Completed Reports List */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-headline">Inspection Reports</CardTitle>
                  <CardDescription>Review recent maintenance data</CardDescription>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search tasks..." className="pl-9 bg-background/50 border-border w-64" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockCompletedTasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => {
                    setSelectedTask(task)
                    setSummary(null)
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                    selectedTask?.id === task.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border bg-background/20 hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-primary">{task.id}</span>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold border-emerald-500/30 text-emerald-500">Completed</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">{task.date}</span>
                  </div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-primary transition-colors">{task.asset}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold text-white">
                        {task.technician[0]}
                      </div>
                      <span className="text-xs text-muted-foreground">{task.technician}</span>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform ${selectedTask?.id === task.id ? 'translate-x-1 text-primary' : 'text-muted-foreground'}`} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Maintenance Analyst */}
          <div className="space-y-6">
            <Card className="border-border bg-card/40 backdrop-blur-sm shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Bot className="h-32 w-32 text-primary" />
              </div>
              <CardHeader className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-primary/20 p-1.5 rounded-md">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary font-bold tracking-tight">AI ANALYST</Badge>
                </div>
                <CardTitle className="text-2xl font-headline font-bold text-white">Maintenance Reasoner</CardTitle>
                <CardDescription>Transform complex technician notes into actionable summaries.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 relative">
                {!selectedTask ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-border rounded-xl">
                    <Bot className="h-12 w-12 text-muted-foreground opacity-50" />
                    <div>
                      <p className="text-white font-semibold">No Task Selected</p>
                      <p className="text-sm text-muted-foreground">Select a completed report from the list to analyze.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Field Tech Notes</Label>
                      <div className="p-4 rounded-lg bg-background/50 border border-border text-sm text-white italic leading-relaxed">
                        "{selectedTask.notes}"
                      </div>
                    </div>

                    <Button 
                      onClick={handleGenerateSummary} 
                      disabled={isGenerating}
                      className="w-full bg-primary hover:bg-primary/90 electric-glow"
                    >
                      {isGenerating ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      {isGenerating ? "Analyzing Infrastructure..." : "Generate AI Summary"}
                    </Button>

                    {summary && (
                      <div className="space-y-2 animate-in fade-in zoom-in-95 duration-500">
                        <Label className="text-accent font-bold uppercase text-[10px] tracking-widest flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Executive Summary
                        </Label>
                        <Card className="bg-accent/5 border-accent/20 shadow-inner">
                          <CardContent className="p-4">
                            <p className="text-sm text-white leading-relaxed font-medium">
                              {summary}
                            </p>
                            <div className="mt-4 flex gap-2">
                              <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold border-accent/30 hover:bg-accent/10">
                                COPY TO REPORT
                              </Button>
                              <Button size="sm" variant="outline" className="h-7 text-[10px] font-bold border-accent/30 hover:bg-accent/10">
                                EMAIL STAKEHOLDERS
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border bg-card/40 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-primary" /> Report Attachments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-video rounded-lg bg-background border border-border overflow-hidden group cursor-pointer relative">
                    <img 
                      src="https://picsum.photos/seed/panel/400/300" 
                      alt="Site Photo" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 backdrop-blur-sm text-[10px] font-bold">THERMAL_SCAN_01.JPG</div>
                  </div>
                  <div className="aspect-video rounded-lg bg-background border border-border overflow-hidden group cursor-pointer relative">
                    <img 
                      src="https://picsum.photos/seed/sig/400/300" 
                      alt="Signature" 
                      className="w-full h-full object-contain p-4 grayscale group-hover:grayscale-0 transition-all duration-500 invert"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 backdrop-blur-sm text-[10px] font-bold">CLIENT_SIG_VERIFIED</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}