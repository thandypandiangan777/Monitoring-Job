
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { 
  Fuel, 
  Thermometer, 
  Zap, 
  Gauge, 
  Settings, 
  Save, 
  History,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const gensetChecklist = [
  { id: "A1", cat: "A", label: "Level & kualitas bahan bakar solar", method: "Visual / Dipstick" },
  { id: "A2", cat: "A", label: "Kebocoran fuel system (pipa, selang, sambungan)", method: "Visual inspection" },
  { id: "A3", cat: "A", label: "Level oli mesin & tekanan oli saat running ≥ 2 Bar", method: "Dipstick + oil gauge" },
  { id: "A4", cat: "A", label: "Kondisi oli — warna & kekentalan; catat HM", method: "Visual + catat HM" },
  { id: "B1", cat: "B", label: "Level & kondisi coolant / air radiator", method: "Visual + pH strip" },
  { id: "B2", cat: "B", label: "Kebocoran hose, clamp, radiator saat running", method: "Visual inspection" },
  { id: "B3", cat: "B", label: "Kebersihan sirip radiator & kondisi fan belt", method: "Visual + deflection test" },
  { id: "B4", cat: "B", label: "Suhu operasi saat running — normal < 95°C", method: "Panel gauge / termometer" },
  { id: "C1", cat: "C", label: "Tegangan baterai — min ≥ 24V DC; terminal OK", method: "Voltmeter / visual" },
  { id: "C2", cat: "C", label: "Fungsi charger baterai & alternator saat running", method: "Voltmeter: 27–28V DC" },
  { id: "C3", cat: "C", label: "Kondisi kabel & konektor — tidak terkelupas", method: "Visual inspection" },
  { id: "C4", cat: "C", label: "Test starting motor — respons normal", method: "Functional test" },
  { id: "D1", cat: "D", label: "Tegangan output 3 phase LL ≈ 380V ± 5%", method: "Voltmeter / panel" },
  { id: "D2", cat: "D", label: "Arus beban per phase — imbalance < 10%", method: "Clamp meter" },
  { id: "D3", cat: "D", label: "Frekuensi output — 50 Hz ± 0.5 Hz", method: "Frequency meter" },
  { id: "D4", cat: "D", label: "Fungsi AVR — tegangan stabil saat ada/lepas beban", method: "Observasi panel" },
  { id: "E1", cat: "E", label: "Fungsi AMF & ATS — simulasi PLN padam", method: "Functional test" },
  { id: "E2", cat: "E", label: "Alarm & indikator panel — semua aktif", method: "Visual + functional" },
  { id: "E3", cat: "E", label: "Filter udara — bersihkan atau ganti jika kotor", method: "Visual / tap & blow" },
  { id: "E4", cat: "E", label: "Kebersihan ruang genset, ventilasi, APAR valid", method: "Visual inspection" },
  { id: "E5", cat: "E", label: "Catat Hour Meter aktual & konsumsi bahan bakar", method: "Baca meter, catat log" },
  { id: "E6", cat: "E", label: "Tombol Manual/Auto/Off", method: "Functional" },
  { id: "E7", cat: "E", label: "Display", method: "Visual" },
  { id: "E8", cat: "E", label: "Charger Batteray", method: "Visual/Voltmeter" },
  { id: "E9", cat: "E", label: "Emergency stop button", method: "Functional" },
]

export default function GensetChecklistPage() {
  const [selectedUnit, setSelectedUnit] = useState<"Genset 1" | "Genset 2">("Genset 1")
  const { toast } = useToast()
  const [form, setForm] = useState<any>({
    docNumber: "FM-ENG-GS-003",
    year: 2026,
    period: "Quarterly",
    picName: "",
    jabatan: "",
    location: "",
    checklist: gensetChecklist.reduce((acc, item) => ({
      ...acc,
      [item.id]: { unitStatus: "OK", panelStatus: "OK", keterangan: "" }
    }), {}),
    findingsUnit1: "",
    findingsUnit2: "",
    actionPlan: ""
  })

  const updateItem = (id: string, field: string, value: string) => {
    setForm((prev: any) => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [id]: { ...prev.checklist[id], [field]: value }
      }
    }))
  }

  const handleSubmit = () => {
    toast({
      title: "Genset Checklist Submitted",
      description: `Maintenance report for ${selectedUnit} has been recorded.`
    })
  }

  const summary = useMemo(() => {
    const items = Object.values(form.checklist) as any[]
    const unitOk = items.filter(i => i.unitStatus === "OK").length
    const unitFail = items.filter(i => i.unitStatus === "Temuan").length
    const panelOk = items.filter(i => i.panelStatus === "OK").length
    const panelFail = items.filter(i => i.panelStatus === "Temuan").length
    
    return {
      unitOk, unitFail,
      panelOk, panelFail,
      total: gensetChecklist.length,
      percent: ((unitOk + panelOk) / (gensetChecklist.length * 2)) * 100
    }
  }, [form.checklist])

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8 pb-32">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Fuel className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tighter italic">
                Quarterly Genset Maintenance
              </h1>
              <p className="text-muted-foreground text-sm font-medium">Checklist Pemeliharaan Genset 670 KVA - Dept. Teknik</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <RadioGroup 
              value={selectedUnit} 
              onValueChange={(val: any) => setSelectedUnit(val)}
              className="flex bg-card/40 p-1 rounded-lg border border-border"
            >
              <div className="flex items-center">
                <RadioGroupItem value="Genset 1" id="g1" className="sr-only" />
                <Label 
                  htmlFor="g1" 
                  className={cn(
                    "px-4 py-2 rounded-md cursor-pointer text-xs font-bold transition-all",
                    selectedUnit === "Genset 1" ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
                  )}
                >GENSET 1</Label>
              </div>
              <div className="flex items-center">
                <RadioGroupItem value="Genset 2" id="g2" className="sr-only" />
                <Label 
                  htmlFor="g2" 
                  className={cn(
                    "px-4 py-2 rounded-md cursor-pointer text-xs font-bold transition-all",
                    selectedUnit === "Genset 2" ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
                  )}
                >GENSET 2</Label>
              </div>
            </RadioGroup>
            <Button onClick={handleSubmit} className="bg-emerald-600 hover:bg-emerald-500 electric-glow">
              <Save className="h-4 w-4 mr-2" /> Submit Report
            </Button>
          </div>
        </header>

        {/* Info Card */}
        <Card className="border-border bg-card/40 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">No. Dokumen</Label>
              <Input value={form.docNumber} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Tanggal</Label>
              <Input type="date" className="h-9 bg-background/50 text-xs" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Nama PIC</Label>
              <Input placeholder="Input nama teknisi..." className="h-9 bg-background/50 text-xs" value={form.picName} onChange={e => setForm({...form, picName: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Lokasi</Label>
              <Input placeholder="Ruang Genset A" className="h-9 bg-background/50 text-xs" />
            </div>
          </CardContent>
        </Card>

        {/* Checklist Tabs */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tracking-widest italic uppercase">
              <Settings className="h-5 w-5 text-primary" /> Maintenance Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="A" className="w-full">
              <TabsList className="bg-background/40 p-1 mb-8 w-full justify-start overflow-x-auto h-auto">
                <TabsTrigger value="A" className="text-[10px] font-bold uppercase py-2 px-6 gap-2">
                  <Fuel className="h-3 w-3" /> A. Fuel & Oil
                </TabsTrigger>
                <TabsTrigger value="B" className="text-[10px] font-bold uppercase py-2 px-6 gap-2">
                  <Thermometer className="h-3 w-3" /> B. Cooling
                </TabsTrigger>
                <TabsTrigger value="C" className="text-[10px] font-bold uppercase py-2 px-6 gap-2">
                  <Zap className="h-3 w-3" /> C. Electrical
                </TabsTrigger>
                <TabsTrigger value="D" className="text-[10px] font-bold uppercase py-2 px-6 gap-2">
                  <Gauge className="h-3 w-3" /> D. Generator
                </TabsTrigger>
                <TabsTrigger value="E" className="text-[10px] font-bold uppercase py-2 px-6 gap-2">
                  <Settings className="h-3 w-3" /> E. Control
                </TabsTrigger>
              </TabsList>

              {["A", "B", "C", "D", "E"].map(catId => (
                <TabsContent key={catId} value={catId} className="space-y-4">
                  <div className="grid gap-3">
                    {gensetChecklist.filter(i => i.cat === catId).map(item => (
                      <div key={item.id} className="p-4 rounded-xl bg-background/20 border border-border/50 hover:border-primary/40 transition-all">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="font-mono text-[10px] border-primary/50 text-primary">{item.id}</Badge>
                              <h3 className="font-bold text-white text-sm">{item.label}</h3>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                              <Info className="h-3 w-3" /> {item.method}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-6">
                            {/* Unit Status */}
                            <div className="space-y-2">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground block text-center">Status Unit</Label>
                              <div className="flex bg-secondary/30 p-1 rounded-lg border border-border">
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-3 text-[10px] font-bold", form.checklist[item.id].unitStatus === "OK" ? "bg-emerald-500/20 text-emerald-500" : "text-muted-foreground")}
                                  onClick={() => updateItem(item.id, "unitStatus", "OK")}
                                >OK</Button>
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-3 text-[10px] font-bold", form.checklist[item.id].unitStatus === "Temuan" ? "bg-red-500/20 text-red-500" : "text-muted-foreground")}
                                  onClick={() => updateItem(item.id, "unitStatus", "Temuan")}
                                >FAIL</Button>
                              </div>
                            </div>

                            {/* Panel Status */}
                            <div className="space-y-2">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground block text-center">Status Panel</Label>
                              <div className="flex bg-secondary/30 p-1 rounded-lg border border-border">
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-3 text-[10px] font-bold", form.checklist[item.id].panelStatus === "OK" ? "bg-emerald-500/20 text-emerald-500" : "text-muted-foreground")}
                                  onClick={() => updateItem(item.id, "panelStatus", "OK")}
                                >OK</Button>
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-3 text-[10px] font-bold", form.checklist[item.id].panelStatus === "Temuan" ? "bg-red-500/20 text-red-500" : "text-muted-foreground")}
                                  onClick={() => updateItem(item.id, "panelStatus", "Temuan")}
                                >FAIL</Button>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground">Keterangan</Label>
                              <Input 
                                placeholder="Detail hasil ukur..." 
                                className="h-9 w-48 bg-background/40 border-border text-xs"
                                value={form.checklist[item.id].keterangan}
                                onChange={e => updateItem(item.id, "keterangan", e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Section IV: Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-border bg-card/40 backdrop-blur-sm border-l-4 border-l-amber-500">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 italic uppercase">
                <AlertTriangle className="h-5 w-5 text-amber-500" /> IV. Temuan & Rekomendasi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase">Temuan Unit 1 & Panel</Label>
                <Textarea 
                  placeholder="Catat semua temuan teknis Unit 1..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.findingsUnit1}
                  onChange={e => setForm({...form, findingsUnit1: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase">Temuan Unit 2 & Panel</Label>
                <Textarea 
                  placeholder="Catat semua temuan teknis Unit 2..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.findingsUnit2}
                  onChange={e => setForm({...form, findingsUnit2: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-primary uppercase">Action Plan (Jadwal Perbaikan)</Label>
                <Textarea 
                  placeholder="Rencana tindak lanjut dan estimasi waktu..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.actionPlan}
                  onChange={e => setForm({...form, actionPlan: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          {/* Section V: Approval */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 italic uppercase">
                <CheckCircle2 className="h-5 w-5 text-primary" /> V. Tanda Tangan & Approval
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Teknisi / Operator</Label>
                  <div className="h-32 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px]">
                    Signature Pad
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
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-card/80 backdrop-blur-xl px-8 py-4 rounded-full border border-border shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 transition-all hover:scale-105">
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Unit Issues</span>
             <span className={cn("text-lg font-bold font-mono", summary.unitFail > 0 ? "text-red-500" : "text-emerald-500")}>
               {summary.unitFail}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Panel Issues</span>
             <span className={cn("text-lg font-bold font-mono", summary.panelFail > 0 ? "text-red-500" : "text-emerald-500")}>
               {summary.panelFail}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Completeness</span>
             <span className="text-lg font-bold text-primary font-mono">{summary.percent.toFixed(0)}%</span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <Button onClick={handleSubmit} className="rounded-full bg-primary hover:bg-primary/90 px-8 electric-glow h-10 font-bold uppercase tracking-widest text-[10px]">
             Submit Final Report
           </Button>
        </div>
      </main>
    </div>
  )
}
