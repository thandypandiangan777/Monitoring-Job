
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
  Zap, 
  ClipboardCheck, 
  ShieldCheck, 
  Lightbulb, 
  Activity, 
  Link2, 
  AlertOctagon,
  Save,
  CheckCircle2,
  XCircle,
  Clock,
  History
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const checklistItems = [
  // Visual
  { id: 1, category: "VISUAL", label: "Integritas enclosure (tanpa cacat/deformasi)", normal: "Baik", unit: "-", pic: "Panel" },
  { id: 2, category: "VISUAL", label: "Kebersihan (bebas debu, korosi, kontaminan)", normal: "Bersih", unit: "-", pic: "Panel" },
  { id: 3, category: "VISUAL", label: "Pintu panel (rapat, handle, kunci berfungsi)", normal: "Normal", unit: "-", pic: "Panel" },
  { id: 4, category: "VISUAL", label: "Label & identifikasi panel lengkap & terbaca", normal: "Lengkap", unit: "-", pic: "Panel" },
  { id: 5, category: "VISUAL", label: "Kabel masuk/keluar tertata & diklem baik", normal: "Rapi", unit: "-", pic: "Panel" },
  // Safety
  { id: 6, category: "SAFETY", label: "Earthing (pembumian) visual koneksi baik", normal: "< 10 Ω", unit: "Ω", pic: "PE Bar" },
  { id: 7, category: "SAFETY", label: "Megohm test isolasi main switch", normal: "> 1 MΩ", unit: "MΩ", pic: "Main Switch" },
  { id: 8, category: "SAFETY", label: "Saklar utama posisi & operasi smooth", normal: "Normal", unit: "-", pic: "Main Switch" },
  // MCB
  { id: 9, category: "MCB", label: "Jumlah MCB sesuai spec panel", normal: "Per spec", unit: "unit", pic: "Dist. Board" },
  { id: 10, category: "MCB", label: "MCB tidak ada tanda trip/abnormal", normal: "ON", unit: "-", pic: "Dist. Board" },
  { id: 11, category: "MCB", label: "Label rating (A) & phase jelas pada MCB", normal: "Per spec", unit: "A", pic: "Dist. Board" },
  { id: 12, category: "MCB", label: "MCB trip test merespons dengan cepat", normal: "20-100ms", unit: "detik", pic: "Dist. Board" },
  // Contactor
  { id: 13, category: "CONTACTOR", label: "Kontaktor kondisi fisik baik (tanpa chattering)", normal: "Smooth", unit: "-", pic: "Kontaktor" },
  { id: 14, category: "CONTACTOR", label: "Coil kontaktor bersih & tidak panas", normal: "< 60 °C", unit: "°C", pic: "Coil" },
  { id: 15, category: "CONTACTOR", label: "Arcing contacts tidak oxidized/burned", normal: "Clean", unit: "-", pic: "Contacts" },
  { id: 16, category: "CONTACTOR", label: "Operasi ON/OFF manual test smooth", normal: "Normal", unit: "-", pic: "Kontaktor" },
  // Fuse
  { id: 17, category: "FUSE", label: "Fuse kondisi baik (tidak blown)", normal: "Per spec", unit: "A", pic: "Fuse Holder" },
  { id: 18, category: "FUSE", label: "Fuse holder tidak longgar/corroded", normal: "Rapat", unit: "-", pic: "Fuse Holder" },
  { id: 19, category: "FUSE", label: "RCD/GFCI merespons trip test", normal: "≤ 300ms", unit: "mA", pic: "GFCI" },
  // Pilot Lamp
  { id: 20, category: "LAMP", label: "Pilot lamp normal (ON, nyala terang)", normal: "Spec", unit: "V", pic: "Front" },
  { id: 21, category: "LAMP", label: "Pilot lamp kondisi fisik baik (tidak retak)", normal: "Baik", unit: "-", pic: "Front" },
  { id: 22, category: "LAMP", label: "Warna kode lamp sesuai standar", normal: "RGB", unit: "-", pic: "Front" },
  // Meters
  { id: 23, category: "METERS", label: "A/V Meter kondisi fisik baik (tidak rusak)", normal: "Baik", unit: "-", pic: "Front" },
  { id: 24, category: "METERS", label: "A/V Meter jarum/display merespons", normal: "Linear", unit: "-", pic: "Front" },
  { id: 25, category: "METERS", label: "A/V Meter kalibrasi akurat vs ref", normal: "±5%", unit: "%", pic: "Front" },
  { id: 26, category: "METERS", label: "Koneksi A/V Meter PT/CT tidak longgar", normal: "Rapat", unit: "-", pic: "Terminal" },
  // Terminals
  { id: 27, category: "TERMINALS", label: "Terminal blok tidak korosi/oxidized", normal: "Clean", unit: "-", pic: "Block" },
  { id: 28, category: "TERMINALS", label: "Crimping lug connector rapat", normal: "Rapat", unit: "-", pic: "All" },
  { id: 29, category: "TERMINALS", label: "Kabel masuk ke terminal tidak stripped", normal: "Intact", unit: "-", pic: "Entry" },
  { id: 30, category: "TERMINALS", label: "Warna kode kabel sesuai standar", normal: "RGB", unit: "-", pic: "Dist" },
  // TOR
  { id: 31, category: "TOR", label: "TOR mounted & sekrup pengikat kuat", normal: "Kuat", unit: "-", pic: "Mount" },
  { id: 32, category: "TOR", label: "TOR setting amperage sesuai spec", normal: "Per spec", unit: "A", pic: "Setting" },
  { id: 33, category: "TOR", label: "Trip test TOR merespons manual", normal: "Smooth", unit: "-", pic: "Mech" },
  // Others
  { id: 34, category: "OTHERS", label: "Relay/contactor logic berfungsi", normal: "< 60 °C", unit: "°C", pic: "Logic" },
  { id: 35, category: "OTHERS", label: "Capacitor bank kondisi baik", normal: "Normal", unit: "-", pic: "Capac" },
  { id: 36, category: "OTHERS", label: "Transformer auxiliary tidak panas", normal: "< 80 °C", unit: "°C", pic: "Aux" },
  { id: 37, category: "OTHERS", label: "Switch selector posisi sesuai mode", normal: "Sesuai", unit: "-", pic: "Selector" },
]

export default function NewInspectionPage() {
  const [formState, setFormState] = useState<any>({
    location: "", building: "", panelId: "", voltage: "", capacity: "", status: "Active",
    checklist: checklistItems.reduce((acc, item) => ({ ...acc, [item.id]: { status: "Pass", value: "", notes: "" } }), {}),
    criticalFindings: "", actionItems: ""
  })
  const { toast } = useToast()

  const summaryStats = useMemo(() => {
    const values = Object.values(formState.checklist) as any[]
    const total = values.length
    const pass = values.filter(v => v.status === "Pass").length
    const fail = values.filter(v => v.status === "Fail").length
    const score = total > 0 ? (pass / total) * 100 : 0
    return { total, pass, fail, score }
  }, [formState.checklist])

  const handleChecklistChange = (id: number, field: string, value: string) => {
    setFormState(prev => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [id]: { ...prev.checklist[id], [field]: value }
      }
    }))
  }

  const handleSubmit = () => {
    toast({
      title: "Inspection Submitted",
      description: `Report for ${formState.panelId || 'Panel'} has been saved successfully.`
    })
  }

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8 pb-32">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tight">Form Pemeriksaan Panel Listrik</h1>
            <p className="text-muted-foreground mt-1">Digital Checklist Maintenance & Safety Compliance</p>
          </div>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 electric-glow">
            <Save className="h-4 w-4 mr-2" /> Submit Inspection
          </Button>
        </header>

        {/* Section I: Informas Pemeriksaan */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" /> I. INFORMASI PEMERIKSAAN
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Lokasi / Gedung</Label>
              <Input placeholder="Contoh: Gedung A, Lantai 2" className="bg-background/50 border-border" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Tanggal Pemeriksaan</Label>
              <Input type="date" className="bg-background/50 border-border" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Panel / Tag ID</Label>
              <Input 
                placeholder="LVMDP-01" 
                className="bg-background/50 border-border" 
                value={formState.panelId}
                onChange={(e) => setFormState({...formState, panelId: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Voltase (V)</Label>
              <Input type="number" placeholder="400" className="bg-background/50 border-border" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Kapasitas Panel (A)</Label>
              <Input type="number" placeholder="1000" className="bg-background/50 border-border" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">Status Operasi</Label>
              <RadioGroup defaultValue="Active" className="flex gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Active" id="s1" />
                  <Label htmlFor="s1" className="text-sm">Active</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Maintenance" id="s2" />
                  <Label htmlFor="s2" className="text-sm">Maintenance</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Section II: Checklist */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-primary" /> II. CHECKLIST PEMERIKSAAN
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="VISUAL" className="w-full">
              <TabsList className="bg-background/40 p-1 mb-6 flex-wrap h-auto gap-1">
                <TabsTrigger value="VISUAL" className="text-[10px] uppercase font-bold px-4 py-2">Visual</TabsTrigger>
                <TabsTrigger value="SAFETY" className="text-[10px] uppercase font-bold px-4 py-2">Safety</TabsTrigger>
                <TabsTrigger value="MCB" className="text-[10px] uppercase font-bold px-4 py-2">MCB</TabsTrigger>
                <TabsTrigger value="CONTACTOR" className="text-[10px] uppercase font-bold px-4 py-2">Contactor</TabsTrigger>
                <TabsTrigger value="FUSE" className="text-[10px] uppercase font-bold px-4 py-2">Fuse/RCD</TabsTrigger>
                <TabsTrigger value="LAMP" className="text-[10px] uppercase font-bold px-4 py-2">Lamp</TabsTrigger>
                <TabsTrigger value="METERS" className="text-[10px] uppercase font-bold px-4 py-2">Meters</TabsTrigger>
                <TabsTrigger value="TERMINALS" className="text-[10px] uppercase font-bold px-4 py-2">Terminals</TabsTrigger>
                <TabsTrigger value="TOR" className="text-[10px] uppercase font-bold px-4 py-2">TOR</TabsTrigger>
                <TabsTrigger value="OTHERS" className="text-[10px] uppercase font-bold px-4 py-2">Others</TabsTrigger>
              </TabsList>

              {["VISUAL", "SAFETY", "MCB", "CONTACTOR", "FUSE", "LAMP", "METERS", "TERMINALS", "TOR", "OTHERS"].map((cat) => (
                <TabsContent key={cat} value={cat} className="space-y-4">
                  <div className="grid gap-4">
                    {checklistItems.filter(i => i.category === cat).map((item) => (
                      <div key={item.id} className="p-4 rounded-lg bg-background/20 border border-border/50 group hover:border-primary/30 transition-colors">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-primary">{item.id.toString().padStart(2, '0')}</span>
                              <h3 className="font-bold text-white text-sm">{item.label}</h3>
                            </div>
                            <div className="flex gap-4 text-[10px] text-muted-foreground uppercase font-bold">
                              <span>Normal: <span className="text-accent">{item.normal}</span></span>
                              <span>Loc: {item.pic}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground">Nilai/Hasil</Label>
                              <Input 
                                placeholder={item.unit} 
                                className="h-8 w-24 bg-background/40 border-border text-xs"
                                value={formState.checklist[item.id].value}
                                onChange={(e) => handleChecklistChange(item.id, "value", e.target.value)}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground text-center block">Status</Label>
                              <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-2 text-[10px] font-bold rounded-sm", formState.checklist[item.id].status === "Pass" ? "bg-emerald-500/20 text-emerald-500" : "text-muted-foreground")}
                                  onClick={() => handleChecklistChange(item.id, "status", "Pass")}
                                >PASS</Button>
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-2 text-[10px] font-bold rounded-sm", formState.checklist[item.id].status === "Fail" ? "bg-red-500/20 text-red-500" : "text-muted-foreground")}
                                  onClick={() => handleChecklistChange(item.id, "status", "Fail")}
                                >FAIL</Button>
                                <Button 
                                  variant="ghost" size="sm" 
                                  className={cn("h-7 px-2 text-[10px] font-bold rounded-sm", formState.checklist[item.id].status === "N/A" ? "bg-muted text-white" : "text-muted-foreground")}
                                  onClick={() => handleChecklistChange(item.id, "status", "N/A")}
                                >N/A</Button>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground">Catatan</Label>
                              <Input 
                                placeholder="Opsional..." 
                                className="h-8 w-40 bg-background/40 border-border text-xs"
                                value={formState.checklist[item.id].notes}
                                onChange={(e) => handleChecklistChange(item.id, "notes", e.target.value)}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Section III: Summary */}
          <Card className="border-border bg-card/40 backdrop-blur-sm border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 uppercase tracking-widest">
                <Activity className="h-5 w-5 text-primary" /> III. RINGKASAN HASIL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 rounded-lg bg-background/40 border border-border text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Total Item</p>
                  <p className="text-xl font-bold text-white">{summaryStats.total}</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
                  <p className="text-[10px] font-bold text-emerald-500 uppercase">Item Pass</p>
                  <p className="text-xl font-bold text-emerald-500">{summaryStats.pass}</p>
                </div>
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-center">
                  <p className="text-[10px] font-bold text-red-500 uppercase">Item Fail</p>
                  <p className="text-xl font-bold text-red-500">{summaryStats.fail}</p>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <p className="text-[10px] font-bold text-primary uppercase">Compliance</p>
                  <p className="text-xl font-bold text-primary">{summaryStats.score.toFixed(1)}%</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold text-red-400 uppercase flex items-center gap-1">
                    <AlertOctagon className="h-3 w-3" /> Temuan Kritis (Harus Diperbaiki)
                  </Label>
                  <Textarea className="bg-background/50 border-border min-h-[80px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold text-accent uppercase flex items-center gap-1">
                    <History className="h-3 w-3" /> Action Items & Timeline
                  </Label>
                  <Textarea className="bg-background/50 border-border min-h-[80px]" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section IV: Signatures */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 uppercase tracking-widest">
                <ShieldCheck className="h-5 w-5 text-primary" /> IV. TANDA TANGAN & APPROVAL
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4 p-6 rounded-xl border-2 border-dashed border-border/50 bg-background/20">
                <h4 className="text-xs font-bold text-white uppercase text-center border-b border-border pb-2">Teknisi / Inspector</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">Nama Lengkap</Label>
                    <Input className="h-8 bg-background/50 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">No. ID Pegawai</Label>
                    <Input className="h-8 bg-background/50 text-xs" />
                  </div>
                  <div className="h-24 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px]">
                    Draw Signature Here
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-6 rounded-xl border-2 border-dashed border-border/50 bg-background/20">
                <h4 className="text-xs font-bold text-white uppercase text-center border-b border-border pb-2">Supervisor / Approval</h4>
                <div className="space-y-3 opacity-50 cursor-not-allowed">
                  <div className="space-y-1">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">Nama Lengkap</Label>
                    <Input className="h-8 bg-background/50 text-xs" disabled />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">No. ID Pegawai</Label>
                    <Input className="h-8 bg-background/50 text-xs" disabled />
                  </div>
                  <div className="h-24 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px]">
                    Pending Approval
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Floating Actions */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-card/80 backdrop-blur-xl p-4 rounded-full border border-border shadow-2xl z-50">
          <Button variant="outline" className="rounded-full border-border hover:bg-white/5">Cancel</Button>
          <Separator orientation="vertical" className="h-8" />
          <div className="flex flex-col items-center px-4">
             <span className="text-[10px] font-bold text-muted-foreground uppercase">Current Score</span>
             <span className={cn("text-lg font-bold", summaryStats.score < 80 ? "text-red-500" : "text-emerald-500")}>
               {summaryStats.score.toFixed(0)}%
             </span>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <Button onClick={handleSubmit} className="rounded-full bg-primary hover:bg-primary/90 px-8 electric-glow">
            Save Report
          </Button>
        </div>
      </main>
    </div>
  )
}
