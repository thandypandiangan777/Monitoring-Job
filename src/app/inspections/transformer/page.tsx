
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
  Box, 
  ShieldCheck, 
  Thermometer, 
  Zap, 
  Eye, 
  Volume2, 
  Activity, 
  Save, 
  AlertTriangle,
  Info,
  History
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const transformerChecklist = [
  // A. RUANG & LINGKUNGAN
  { id: 1, cat: "A", label: "Kebersihan ruang trafo – tidak ada debu, kotoran", method: "Visual inspection" },
  { id: 2, cat: "A", label: "Tidak ada kebocoran air / rembesan dari atap/dinding", method: "Visual inspection" },
  { id: 3, cat: "A", label: "Suhu ruang tidak terasa panas berlebih – ventilasi OK", method: "Visual + termometer" },
  { id: 4, cat: "A", label: "Penerangan ruangan cukup", method: "Visual inspection" },
  { id: 5, cat: "A", label: "Pintu ruang trafo dapat ditutup rapat", method: "Visual inspection" },
  { id: 6, cat: "A", label: "Rambu bahaya listrik & larangan akses tersedia", method: "Visual inspection" },
  { id: 7, cat: "A", label: "Tidak ada material mudah terbakar dalam ruangan", method: "Visual inspection" },
  // B. KONDISI FISIK TRAFO
  { id: 8, cat: "B", label: "Kondisi tangki/bodi trafo – tidak ada karat parah", method: "Visual inspection" },
  { id: 9, cat: "B", label: "Tidak ada tanda kebocoran minyak (rembesan, noda)", method: "Visual inspection" },
  { id: 10, cat: "B", label: "Level minyak sight glass dalam batas normal", method: "Visual inspection" },
  { id: 11, cat: "B", label: "Warna minyak sight glass – jernih/kuning muda", method: "Visual inspection" },
  // C. BUSHING & TERMINASI
  { id: 12, cat: "C", label: "Bushing HV (20 kV) – tidak ada retak/flashover", method: "Visual inspection" },
  { id: 13, cat: "C", label: "Bushing LV (400 V) – tidak ada retak/panas", method: "Visual inspection" },
  { id: 14, cat: "C", label: "Terminasi kabel/busbar LV – tidak ada kendor", method: "Visual inspection" },
  { id: 15, cat: "C", label: "Tidak ada bau terbakar di area bushing & terminasi", method: "Olfactory test" },
  { id: 16, cat: "C", label: "Kabel grounding trafo – terhubung, baut kencang", method: "Visual inspection" },
  // D. KOMPONEN PROTEKSI
  { id: 17, cat: "D", label: "Buchholz relay – tidak ada indikasi gas", method: "Visual inspection" },
  { id: 18, cat: "D", label: "OTI (Oil Temp Indicator) – pointer bergerak normal", method: "Visual inspection" },
  { id: 19, cat: "D", label: "WTI (Winding Temp Indicator) – pointer bergerak", method: "Visual inspection" },
  { id: 20, cat: "D", label: "Pressure Relief Valve – tidak ada tanda aktif", method: "Visual inspection" },
  { id: 21, cat: "D", label: "Panel kontrol trafo – tidak ada alarm menyala", method: "Visual inspection" },
  // E. OPERASIONAL VISUAL
  { id: 22, cat: "E", label: "Tidak ada suara dengung abnormal dari trafo", method: "Auditory test" },
  { id: 23, cat: "E", label: "Tidak ada getaran berlebih pada bodi trafo", method: "Physical test" },
  { id: 24, cat: "E", label: "Tidak ada percikan/kilatan cahaya di area trafo", method: "Visual inspection" },
  { id: 25, cat: "E", label: "Label/nameplate trafo terbaca jelas", method: "Visual inspection" },
  // F. KUBIKEL 20 kV - FISIK
  { id: 26, cat: "F", label: "Kondisi kubikel – tidak ada karat/korosi parah", method: "Visual inspection" },
  { id: 27, cat: "F", label: "Pintu kubikel dapat ditutup & dikunci rapat", method: "Visual inspection" },
  { id: 28, cat: "F", label: "Tidak ada kebocoran oli dari peralatan dalam kubikel", method: "Visual inspection" },
  { id: 29, cat: "F", label: "Level oli sight glass normal (jika ada)", method: "Visual inspection" },
  // G. KUBIKEL 20 kV - KOMPONEN
  { id: 30, cat: "G", label: "Bushing masuk-keluar tidak ada retak/flashover", method: "Visual inspection" },
  { id: 31, cat: "G", label: "Kontaktor/Switch position sesuai mode operasi", method: "Visual inspection" },
  { id: 32, cat: "G", label: "Fuse/Proteksi peralatan – tidak ada tanda hangus", method: "Visual inspection" },
  { id: 33, cat: "G", label: "Lampu indikator kubikel – normal, tidak ada alarm", method: "Visual inspection" },
  { id: 34, cat: "G", label: "Meter (voltmeter, ampere meter) – pointer normal", method: "Visual inspection" },
  // H. KESELAMATAN & DOKU
  { id: 35, cat: "H", label: "APAR khusus trafo tersedia & masih berlaku", method: "Visual inspection" },
  { id: 36, cat: "H", label: "Detektor asap/panas – indikator normal", method: "Visual inspection" },
  { id: 37, cat: "H", label: "APD (sarung tangan, sepatu safety) tersedia", method: "Visual inspection" },
  { id: 38, cat: "H", label: "Foto kondisi diambil sebagai dokumentasi", method: "Documentation" },
  { id: 39, cat: "H", label: "Temuan dicatat & dilaporkan ke supervisor", method: "Documentation" },
]

export default function TransformerInspectionPage() {
  const { toast } = useToast()
  const [form, setForm] = useState<any>({
    location: "",
    period: "Quarterly",
    inspectionDate: "",
    equipmentId: "TRF-1600-01",
    rating: "1600 kVA | 20kV/400V",
    technician: "",
    supervisor: "",
    checklist: transformerChecklist.reduce((acc, item) => ({
      ...acc,
      [item.id]: { trafoStatus: "OK", kubikel1Status: "OK", kubikel2Status: "OK", notes: "", value: "" }
    }), {}),
    findingsTrafo: "",
    findingsKubikel: ""
  })

  const updateStatus = (id: number, field: string, value: string) => {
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
      title: "Transformer Report Submitted",
      description: `Quarterly inspection for ${form.equipmentId} has been saved.`
    })
  }

  const summary = useMemo(() => {
    const items = Object.values(form.checklist) as any[]
    const trafoOk = items.filter(i => i.trafoStatus === "OK").length
    const trafoFail = items.filter(i => i.trafoStatus === "Temuan").length
    const k1Ok = items.filter(i => i.kubikel1Status === "OK").length
    const k1Fail = items.filter(i => i.kubikel1Status === "Temuan").length
    const k2Ok = items.filter(i => i.kubikel2Status === "OK").length
    const k2Fail = items.filter(i => i.kubikel2Status === "Temuan").length

    const totalChecks = transformerChecklist.length * 3
    const totalOk = trafoOk + k1Ok + k2Ok
    const percent = (totalOk / totalChecks) * 100

    return { trafoOk, trafoFail, k1Ok, k1Fail, k2Ok, k2Fail, percent }
  }, [form.checklist])

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8 pb-32">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl electric-glow">
              <Box className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tighter italic">
                Transformer & Kubikel 20 kV
              </h1>
              <p className="text-muted-foreground text-sm font-medium">Distribution Maintenance - Dept. Teknik Listrik</p>
            </div>
          </div>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 electric-glow">
            <Save className="h-4 w-4 mr-2" /> Submit Maintenance Log
          </Button>
        </header>

        {/* Info Card */}
        <Card className="border-border bg-card/40 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">ID Equipment</Label>
              <Input value={form.equipmentId} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Rating</Label>
              <Input value={form.rating} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Tanggal</Label>
              <Input 
                type="date" 
                className="h-9 bg-background/50 text-xs"
                value={form.inspectionDate}
                onChange={e => setForm({...form, inspectionDate: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Periode</Label>
              <Input value={form.period} readOnly className="h-9 bg-background/50 text-xs" />
            </div>
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Lokasi / Nama RS</Label>
              <Input placeholder="Input nama lokasi..." className="h-9 bg-background/50 text-xs" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Teknisi</Label>
              <Input placeholder="Nama teknisi..." className="h-9 bg-background/50 text-xs" value={form.technician} onChange={e => setForm({...form, technician: e.target.value})} />
            </div>
            <div className="space-y-2 col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Supervisor</Label>
              <Input placeholder="Nama supervisor..." className="h-9 bg-background/50 text-xs" value={form.supervisor} onChange={e => setForm({...form, supervisor: e.target.value})} />
            </div>
          </CardContent>
        </Card>

        {/* Checklist Tabs */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tracking-widest italic uppercase">
              <ShieldCheck className="h-5 w-5 text-primary" /> Maintenance Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="A" className="w-full">
              <TabsList className="bg-background/40 p-1 mb-8 w-full justify-start overflow-x-auto h-auto flex-wrap gap-1">
                {[
                  { id: "A", label: "Ruang", icon: Eye },
                  { id: "B", label: "Fisik", icon: Box },
                  { id: "C", label: "Bushing", icon: Zap },
                  { id: "D", label: "Proteksi", icon: ShieldCheck },
                  { id: "E", label: "Operasional", icon: Volume2 },
                  { id: "F", label: "Kubikel Fisik", icon: Box },
                  { id: "G", label: "Kubikel Komp", icon: Zap },
                  { id: "H", label: "Safety", icon: ShieldCheck },
                ].map(cat => (
                  <TabsTrigger key={cat.id} value={cat.id} className="text-[10px] font-bold uppercase py-2 px-4 gap-2">
                    <cat.icon className="h-3 w-3" /> {cat.id}. {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {["A", "B", "C", "D", "E", "F", "G", "H"].map(catId => (
                <TabsContent key={catId} value={catId} className="space-y-4">
                  <div className="grid gap-3">
                    {transformerChecklist.filter(i => i.cat === catId).map(item => (
                      <div key={item.id} className="p-4 rounded-xl bg-background/20 border border-border/50 hover:border-primary/40 transition-all">
                        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="font-mono text-[10px] border-primary/50 text-primary">{item.id}</Badge>
                              <h3 className="font-bold text-white text-sm">{item.label}</h3>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                              <Info className="h-3 w-3" /> {item.method}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-4">
                            {/* Trafo Status */}
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground block text-center">Trafo</Label>
                              <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                                {["OK", "Temuan", "N/A"].map(st => (
                                  <Button 
                                    key={st} variant="ghost" size="sm" 
                                    className={cn("h-6 px-2 text-[9px] font-bold", form.checklist[item.id].trafoStatus === st ? "bg-primary text-white" : "text-muted-foreground")}
                                    onClick={() => updateStatus(item.id, "trafoStatus", st)}
                                  >{st}</Button>
                                ))}
                              </div>
                            </div>

                            {/* Kubikel 1 Status */}
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground block text-center">Kubikel 1</Label>
                              <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                                {["OK", "Temuan", "N/A"].map(st => (
                                  <Button 
                                    key={st} variant="ghost" size="sm" 
                                    className={cn("h-6 px-2 text-[9px] font-bold", form.checklist[item.id].kubikel1Status === st ? "bg-primary text-white" : "text-muted-foreground")}
                                    onClick={() => updateStatus(item.id, "kubikel1Status", st)}
                                  >{st}</Button>
                                ))}
                              </div>
                            </div>

                            {/* Kubikel 2 Status */}
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground block text-center">Kubikel 2</Label>
                              <div className="flex bg-secondary/30 p-0.5 rounded-md border border-border">
                                {["OK", "Temuan", "N/A"].map(st => (
                                  <Button 
                                    key={st} variant="ghost" size="sm" 
                                    className={cn("h-6 px-2 text-[9px] font-bold", form.checklist[item.id].kubikel2Status === st ? "bg-primary text-white" : "text-muted-foreground")}
                                    onClick={() => updateStatus(item.id, "kubikel2Status", st)}
                                  >{st}</Button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground">Catat / HM</Label>
                              <Input 
                                placeholder="Value..." 
                                className="h-8 w-24 bg-background/40 border-border text-xs"
                                value={form.checklist[item.id].value}
                                onChange={e => updateStatus(item.id, "value", e.target.value)}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[9px] uppercase font-bold text-muted-foreground">Catatan</Label>
                              <Input 
                                placeholder="Keterangan..." 
                                className="h-8 w-32 bg-background/40 border-border text-xs"
                                value={form.checklist[item.id].notes}
                                onChange={e => updateStatus(item.id, "notes", e.target.value)}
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
                <Label className="text-[10px] font-bold text-muted-foreground uppercase">Temuan TRAFO</Label>
                <Textarea 
                  placeholder="Catat semua temuan teknis Trafo..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.findingsTrafo}
                  onChange={e => setForm({...form, findingsTrafo: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase">Temuan KUBIKEL 1 & 2</Label>
                <Textarea 
                  placeholder="Catat semua temuan teknis Kubikel..." 
                  className="bg-background/50 border-border text-sm min-h-[100px]"
                  value={form.findingsKubikel}
                  onChange={e => setForm({...form, findingsKubikel: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          {/* Section V: Approval */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 italic uppercase">
                <Activity className="h-5 w-5 text-primary" /> V. Tanda Tangan & Approval
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4 p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center">
                  <Label className="text-[10px] uppercase font-bold text-muted-foreground">Teknisi / Inspector</Label>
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
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-card/80 backdrop-blur-xl px-8 py-4 rounded-full border border-border shadow-2xl z-50 transition-all hover:scale-105">
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Trafo Issues</span>
             <span className={cn("text-lg font-bold font-mono", summary.trafoFail > 0 ? "text-red-500" : "text-emerald-500")}>
               {summary.trafoFail}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Kubikel Issues</span>
             <span className={cn("text-lg font-bold font-mono", (summary.k1Fail + summary.k2Fail) > 0 ? "text-red-500" : "text-emerald-500")}>
               {summary.k1Fail + summary.k2Fail}
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[9px] font-bold text-muted-foreground uppercase">Overall Health</span>
             <span className="text-lg font-bold text-primary font-mono">{summary.percent.toFixed(0)}%</span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <Button onClick={handleSubmit} className="rounded-full bg-primary hover:bg-primary/90 px-8 electric-glow h-10 font-bold uppercase tracking-widest text-[10px]">
             Submit Report
           </Button>
        </div>
      </main>
    </div>
  )
}
