
"use client"

import { useState, useMemo } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { 
  Activity, 
  ShieldCheck, 
  Thermometer, 
  Zap, 
  Eye, 
  Settings, 
  Save, 
  AlertTriangle,
  Info,
  History,
  CheckCircle2,
  Gauge
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const steps = Array.from({ length: 12 }, (_, i) => i + 1);

export default function CapacitorBankPage() {
  const { toast } = useToast()
  const [form, setForm] = useState<any>({
    location: "",
    date: "",
    period: "Quarterly",
    panelId: "CAP-800-B1",
    totalCapacity: 800,
    nominalVoltage: 400,
    steps: steps.reduce((acc, step) => ({
      ...acc,
      [step]: { 
        physicalStatus: "Pass", 
        v_a_value: "", 
        tempValue: "", 
        contactorStatus: "Pass", 
        fuseL1: "", 
        fuseL2: "", 
        fuseL3: "", 
        lampStatus: "Pass",
        notes: "" 
      }
    }), {}),
    displayMonitoring: {
      panelCondition: "Pass",
      voltageAccuracy: "",
      currentAccuracy: "",
      powerFactor: "",
      temperatureDisplay: ""
    },
    findings: "",
    actionPlan: ""
  });

  const updateStep = (step: number, field: string, value: string) => {
    setForm((prev: any) => ({
      ...prev,
      steps: {
        ...prev.steps,
        [step]: { ...prev.steps[step], [field]: value }
      }
    }));
  };

  const updateDisplay = (field: string, value: string) => {
    setForm((prev: any) => ({
      ...prev,
      displayMonitoring: {
        ...prev.displayMonitoring,
        [field]: value
      }
    }));
  };

  const handleSubmit = () => {
    toast({
      title: "Capacitor Bank Log Submitted",
      description: `Report for ${form.panelId} has been successfully saved to the system.`
    })
  }

  const summary = useMemo(() => {
    let passCount = 0;
    let failCount = 0;

    Object.values(form.steps).forEach((step: any) => {
      if (step.physicalStatus === "Pass") passCount++;
      if (step.physicalStatus === "Fail") failCount++;
      if (step.contactorStatus === "Pass") passCount++;
      if (step.contactorStatus === "Fail") failCount++;
      if (step.lampStatus === "Pass") passCount++;
      if (step.lampStatus === "Fail") failCount++;
    });

    if (form.displayMonitoring.panelCondition === "Pass") passCount++;
    if (form.displayMonitoring.panelCondition === "Fail") failCount++;

    return { passCount, failCount };
  }, [form.steps, form.displayMonitoring]);

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8 pb-32">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl electric-glow">
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tighter italic">
                Capacitor Bank 800 kVAR
              </h1>
              <p className="text-muted-foreground text-sm font-medium">Periodic Maintenance - Quarterly Checklist</p>
            </div>
          </div>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 electric-glow">
            <Save className="h-4 w-4 mr-2" /> Submit Inspection
          </Button>
        </header>

        {/* Section I: General Info */}
        <Card className="border-border bg-card/40 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Lokasi / Gedung</Label>
              <Input placeholder="Gedung Utama, Ruang LVMDP" className="h-9 bg-background/50 text-xs" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Tanggal</Label>
              <Input type="date" className="h-9 bg-background/50 text-xs" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Periode</Label>
              <Input value={form.period} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Panel ID</Label>
              <Input value={form.panelId} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Kapasitas (kVAR)</Label>
              <Input value={form.totalCapacity} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
          </CardContent>
        </Card>

        {/* Section II: 12-Step Checklist */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tracking-widest italic uppercase">
              <ShieldCheck className="h-5 w-5 text-primary" /> II. Checklist Pemeriksaan (12 Step)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="1" className="w-full">
              <TabsList className="bg-background/40 p-1 mb-8 w-full justify-start overflow-x-auto h-auto flex-wrap gap-1">
                {steps.map(s => (
                  <TabsTrigger key={s} value={s.toString()} className="text-[10px] font-bold uppercase py-2 px-4">
                    Step {s}
                  </TabsTrigger>
                ))}
                <TabsTrigger value="monitoring" className="text-[10px] font-bold uppercase py-2 px-4 gap-2">
                  <Gauge className="h-3 w-3" /> Monitoring
                </TabsTrigger>
              </TabsList>

              {steps.map(stepNum => (
                <TabsContent key={stepNum} value={stepNum.toString()} className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Capacitor Unit */}
                    <div className="p-4 rounded-xl bg-background/20 border border-border/50 space-y-4">
                      <div className="flex items-center gap-2 border-b border-border/50 pb-2">
                        <Zap className="h-4 w-4 text-primary" />
                        <h3 className="font-bold text-white text-sm uppercase">Unit {stepNum} - Kapasitor</h3>
                      </div>
                      
                      <div className="grid gap-4">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium">Kondisi Fisik (Baik)</Label>
                          <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                            {["Pass", "Fail", "N/A"].map(st => (
                              <Button 
                                key={st} variant="ghost" size="sm" 
                                className={cn("h-6 px-3 text-[9px] font-bold", form.steps[stepNum].physicalStatus === st ? "bg-primary text-white" : "text-muted-foreground")}
                                onClick={() => updateStep(stepNum, "physicalStatus", st)}
                              >{st}</Button>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <Label className="text-[9px] uppercase font-bold text-muted-foreground">Tegangan & Arus (V/A)</Label>
                            <Input 
                              placeholder="e.g. 400V / 12A" 
                              className="h-8 bg-background/40 border-border text-xs"
                              value={form.steps[stepNum].v_a_value}
                              onChange={e => updateStep(stepNum, "v_a_value", e.target.value)}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-[9px] uppercase font-bold text-muted-foreground">{"Temperatur (< 55°C)"}</Label>
                            <Input 
                              placeholder="e.g. 42°C" 
                              className="h-8 bg-background/40 border-border text-xs"
                              value={form.steps[stepNum].tempValue}
                              onChange={e => updateStep(stepNum, "tempValue", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contactor & Lamp */}
                    <div className="p-4 rounded-xl bg-background/20 border border-border/50 space-y-4">
                      <div className="flex items-center gap-2 border-b border-border/50 pb-2">
                        <Settings className="h-4 w-4 text-primary" />
                        <h3 className="font-bold text-white text-sm uppercase">Step {stepNum} - Kontrol</h3>
                      </div>

                      <div className="grid gap-4">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium">Kontaktor (Smooth)</Label>
                          <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                            {["Pass", "Fail", "N/A"].map(st => (
                              <Button 
                                key={st} variant="ghost" size="sm" 
                                className={cn("h-6 px-3 text-[9px] font-bold", form.steps[stepNum].contactorStatus === st ? "bg-primary text-white" : "text-muted-foreground")}
                                onClick={() => updateStep(stepNum, "contactorStatus", st)}
                              >{st}</Button>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Label className="text-xs font-medium">Pilot Lamp (Nyala)</Label>
                          <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                            {["Pass", "Fail", "N/A"].map(st => (
                              <Button 
                                key={st} variant="ghost" size="sm" 
                                className={cn("h-6 px-3 text-[9px] font-bold", form.steps[stepNum].lampStatus === st ? "bg-primary text-white" : "text-muted-foreground")}
                                onClick={() => updateStep(stepNum, "lampStatus", st)}
                              >{st}</Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Fuses (3 Phase) */}
                    <div className="p-4 rounded-xl bg-background/20 border border-border/50 col-span-1 lg:col-span-2 space-y-4">
                      <div className="flex items-center gap-2 border-b border-border/50 pb-2">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        <h3 className="font-bold text-white text-sm uppercase">Fuses Phase L1, L2, L3</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <Label className="text-[9px] uppercase font-bold text-muted-foreground">Fuse L1 (A)</Label>
                          <Input 
                            placeholder="Rating L1" 
                            className="h-8 bg-background/40 border-border text-xs"
                            value={form.steps[stepNum].fuseL1}
                            onChange={e => updateStep(stepNum, "fuseL1", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[9px] uppercase font-bold text-muted-foreground">Fuse L2 (A)</Label>
                          <Input 
                            placeholder="Rating L2" 
                            className="h-8 bg-background/40 border-border text-xs"
                            value={form.steps[stepNum].fuseL2}
                            onChange={e => updateStep(stepNum, "fuseL2", e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[9px] uppercase font-bold text-muted-foreground">Fuse L3 (A)</Label>
                          <Input 
                            placeholder="Rating L3" 
                            className="h-8 bg-background/40 border-border text-xs"
                            value={form.steps[stepNum].fuseL3}
                            onChange={e => updateStep(stepNum, "fuseL3", e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[9px] uppercase font-bold text-muted-foreground">Catatan Tambahan Step {stepNum}</Label>
                        <Input 
                          placeholder="Opsional..." 
                          className="h-8 bg-background/40 border-border text-xs"
                          value={form.steps[stepNum].notes}
                          onChange={e => updateStep(stepNum, "notes", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}

              <TabsContent value="monitoring" className="space-y-6">
                <div className="p-6 rounded-xl bg-background/20 border border-border/50 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-medium">Display Panel (Fungsi)</Label>
                        <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                          {["Pass", "Fail", "N/A"].map(st => (
                            <Button 
                              key={st} variant="ghost" size="sm" 
                              className={cn("h-6 px-3 text-[9px] font-bold", form.displayMonitoring.panelCondition === st ? "bg-primary text-white" : "text-muted-foreground")}
                              onClick={() => updateDisplay("panelCondition", st)}
                            >{st}</Button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Voltage Accuracy (±5%)</Label>
                        <Input placeholder="Read value..." className="h-9 bg-background/50 text-xs" value={form.displayMonitoring.voltageAccuracy} onChange={e => updateDisplay("voltageAccuracy", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Current Accuracy (Linear)</Label>
                        <Input placeholder="Read value..." className="h-9 bg-background/50 text-xs" value={form.displayMonitoring.currentAccuracy} onChange={e => updateDisplay("currentAccuracy", e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Power Factor (0.85-1.0)</Label>
                        <Input placeholder="e.g. 0.98" className="h-9 bg-background/50 text-xs" value={form.displayMonitoring.powerFactor} onChange={e => updateDisplay("powerFactor", e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Temperature Display</Label>
                        <Input placeholder="e.g. 45°C" className="h-9 bg-background/50 text-xs" value={form.displayMonitoring.temperatureDisplay} onChange={e => updateDisplay("temperatureDisplay", e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Section IV: Findings & Rekomendasi */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-border bg-card/40 backdrop-blur-sm border-l-4 border-l-amber-500">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 italic uppercase">
                <AlertTriangle className="h-5 w-5 text-amber-500" /> IV. Temuan & Rekomendasi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase">Catatan / Temuan Penting</Label>
                <Textarea 
                  placeholder="Catat semua temuan teknis panel kapasitor..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.findings}
                  onChange={e => setForm({...form, findings: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-primary uppercase">Action Plan</Label>
                <Textarea 
                  placeholder="Rencana tindak lanjut dan perbaikan..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.actionPlan}
                  onChange={e => setForm({...form, actionPlan: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          {/* Section VI: Signatures */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 italic uppercase">
                <CheckCircle2 className="h-5 w-5 text-primary" /> VI. Tanda Tangan & Approval
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Teknisi / Inspector</Label>
                  <div className="h-32 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px]">
                    Draw Signature Here
                  </div>
                  <Input placeholder="Nama Teknisi" className="h-8 text-center text-xs bg-background/50" />
                </div>
                <div className="space-y-4 p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center opacity-50 grayscale">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Supervisor / Approval</Label>
                  <div className="h-32 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px]">
                    Pending Signature
                  </div>
                  <Input placeholder="Nama Supervisor" className="h-8 text-center text-xs bg-background/50" disabled />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Floating Summary Bar */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-card/80 backdrop-blur-xl px-8 py-4 rounded-full border border-border shadow-2xl z-50 transition-all hover:scale-105">
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Items Pass</span>
             <span className="text-lg font-bold font-mono text-emerald-500">
               {summary.passCount}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Items Fail</span>
             <span className={cn("text-lg font-bold font-mono", summary.failCount > 0 ? "text-red-500" : "text-emerald-500")}>
               {summary.failCount}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Status</span>
             <Badge variant="outline" className={cn("text-[10px] font-bold", summary.failCount > 0 ? "border-red-500 text-red-500" : "border-emerald-500 text-emerald-500")}>
               {summary.failCount > 0 ? "TEMUAN" : "NORMAL"}
             </Badge>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <Button onClick={handleSubmit} className="rounded-full bg-primary hover:bg-primary/90 px-8 electric-glow h-10 font-bold uppercase tracking-widest text-[10px]">
             Submit Final Log
           </Button>
        </div>
      </main>
    </div>
  )
}
