
"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { 
  Fuel, 
  Timer, 
  Zap, 
  Gauge, 
  Activity, 
  Save, 
  CheckCircle2, 
  AlertTriangle,
  History,
  Phone,
  User,
  Clock,
  NotebookTabs
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function GensetLogbookPage() {
  const [selectedUnit, setSelectedUnit] = useState<"GENSET 1" | "GENSET 2">("GENSET 1")
  const { toast } = useToast()
  const [form, setForm] = useState<any>({
    docNumber: "FM-ENG-GS-001",
    date: "",
    shift: "Pagi",
    technician: "",
    contact: "",
    location: "Gedung Power House",
    purpose: "Test Rutin",
    startTime: "",
    endTime: "",
    duration: "",
    voltages: {
      l1_l2: "", l2_l3: "", l3_l1: "",
      l1_n: "", l2_n: "", l3_n: ""
    },
    currents: {
      l1: "", l2: "", l3: ""
    },
    parameters: {
      frequency: "", rpm: "", hourMeter: "",
      batteryVoltage: "", oilPressure: "", engineTemp: ""
    },
    fuel: {
      initial: "", final: "", consumption: ""
    },
    status: {
      general: "Normal",
      oil: "Cukup",
      coolant: "Normal",
      fuelLevel: "≥ 75%",
      airFilter: "Bersih",
      leaks: "Tidak Ada"
    },
    notes: ""
  });

  const updateSubfield = (section: string, field: string, value: string) => {
    setForm((prev: any) => ({
      ...prev, [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleSubmit = () => {
    toast({
      title: "Running Log Saved",
      description: `Operational log for ${selectedUnit} has been recorded successfully.`
    })
  }

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8 pb-32">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl electric-glow">
              <NotebookTabs className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tighter italic">
                Operasional Genset 670 kVA
              </h1>
              <p className="text-muted-foreground text-sm font-medium">Daily Logbook & Running Test Records</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-card/40 p-1 rounded-lg border border-border">
              {["GENSET 1", "GENSET 2"].map(unit => (
                <Button 
                  key={unit}
                  variant="ghost" 
                  size="sm"
                  className={cn(
                    "px-4 h-8 text-[10px] font-bold uppercase tracking-widest",
                    selectedUnit === unit ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-white"
                  )}
                  onClick={() => setSelectedUnit(unit as any)}
                >
                  {unit}
                </Button>
              ))}
            </div>
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 electric-glow">
              <Save className="h-4 w-4 mr-2" /> Log Operation
            </Button>
          </div>
        </header>

        {/* Section: General Info */}
        <Card className="border-border bg-card/40 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">No. Dokumen</Label>
              <Input value={form.docNumber} readOnly className="h-9 bg-background/50 text-xs font-mono" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Tanggal</Label>
              <Input type="date" className="h-9 bg-background/50 text-xs" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Shift</Label>
              <Select value={form.shift} onValueChange={v => setForm({...form, shift: v})}>
                <SelectTrigger className="h-9 bg-background/50 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pagi">Pagi</SelectItem>
                  <SelectItem value="Sore">Sore</SelectItem>
                  <SelectItem value="Malam">Malam</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Nama Teknisi</Label>
              <Input placeholder="Input nama teknisi..." className="h-9 bg-background/50 text-xs" value={form.technician} onChange={e => setForm({...form, technician: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">No. HP / Ext</Label>
              <Input placeholder="08xx / Ext: xxx" className="h-9 bg-background/50 text-xs" value={form.contact} onChange={e => setForm({...form, contact: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Keperluan Operasi</Label>
              <Select value={form.purpose} onValueChange={v => setForm({...form, purpose: v})}>
                <SelectTrigger className="h-9 bg-background/50 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PLN Padam">PLN Padam</SelectItem>
                  <SelectItem value="Test Rutin">Test Rutin</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                  <SelectItem value="Lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 col-span-1 lg:col-span-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Lokasi</Label>
              <Input placeholder="Gedung Power House" className="h-9 bg-background/50 text-xs" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 1 & 2: Time & Voltage */}
          <div className="space-y-8">
            <Card className="border-border bg-card/40 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                  <Timer className="h-4 w-4 text-primary" /> 1. Waktu Operasi
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Jam Mulai</Label>
                  <Input type="time" className="h-8 bg-background/40 text-xs" value={form.startTime} onChange={e => setForm({...form, startTime: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Jam Selesai</Label>
                  <Input type="time" className="h-8 bg-background/40 text-xs" value={form.endTime} onChange={e => setForm({...form, endTime: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Durasi (Menit)</Label>
                  <Input placeholder="Min" className="h-8 bg-background/40 text-xs" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/40 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                  <Zap className="h-4 w-4 text-primary" /> 2. Tegangan (Voltage)
                </CardTitle>
                <CardDescription className="text-[10px] font-bold text-accent">Ref Normal: LL 380V ±5% | LN 220V ±5%</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1 col-span-3">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground italic">Line to Line (LL)</Label>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L1-L2</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l1_l2} onChange={e => updateSubfield("voltages", "l1_l2", e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L2-L3</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l2_l3} onChange={e => updateSubfield("voltages", "l2_l3", e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L3-L1</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l3_l1} onChange={e => updateSubfield("voltages", "l3_l1", e.target.value)} />
                  </div>
                </div>
                <Separator className="bg-border/50" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1 col-span-3">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground italic">Line to Neutral (LN)</Label>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L1-N</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l1_n} onChange={e => updateSubfield("voltages", "l1_n", e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L2-N</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l2_n} onChange={e => updateSubfield("voltages", "l2_n", e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase font-bold text-muted-foreground">V L3-N</Label>
                    <Input placeholder="Volt AC" className="h-8 bg-background/40 text-xs" value={form.voltages.l3_n} onChange={e => updateSubfield("voltages", "l3_n", e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 3 & 4: Current & Parameters */}
          <div className="space-y-8">
            <Card className="border-border bg-card/40 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                  <Activity className="h-4 w-4 text-primary" /> 3. Arus (Current)
                </CardTitle>
                <CardDescription className="text-[10px] font-bold text-accent">
                  Ref Normal: Max 1.017 A | Imbalance {"< 10%"}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Ampere L1</Label>
                  <Input placeholder="Ampere" className="h-8 bg-background/40 text-xs" value={form.currents.l1} onChange={e => updateSubfield("currents", "l1", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Ampere L2</Label>
                  <Input placeholder="Ampere" className="h-8 bg-background/40 text-xs" value={form.currents.l2} onChange={e => updateSubfield("currents", "l2", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Ampere L3</Label>
                  <Input placeholder="Ampere" className="h-8 bg-background/40 text-xs" value={form.currents.l3} onChange={e => updateSubfield("currents", "l3", e.target.value)} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/40 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                  <Gauge className="h-4 w-4 text-primary" /> 4. Parameter Mesin
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground flex justify-between">
                    Frekuensi <span className="text-accent">50 Hz</span>
                  </Label>
                  <Input placeholder="Hz" className="h-8 bg-background/40 text-xs" value={form.parameters.frequency} onChange={e => updateSubfield("parameters", "frequency", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground flex justify-between">
                    RPM <span className="text-accent">1500</span>
                  </Label>
                  <Input placeholder="RPM" className="h-8 bg-background/40 text-xs" value={form.parameters.rpm} onChange={e => updateSubfield("parameters", "rpm", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground">Hour Meter</Label>
                  <Input placeholder="Hours" className="h-8 bg-background/40 text-xs" value={form.parameters.hourMeter} onChange={e => updateSubfield("parameters", "hourMeter", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground flex justify-between">
                    V Baterai <span className="text-accent">≥ 24V</span>
                  </Label>
                  <Input placeholder="Volt DC" className="h-8 bg-background/40 text-xs" value={form.parameters.batteryVoltage} onChange={e => updateSubfield("parameters", "batteryVoltage", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground flex justify-between">
                    Press Oil <span className="text-accent">≥ 2 Bar</span>
                  </Label>
                  <Input placeholder="Bar" className="h-8 bg-background/40 text-xs" value={form.parameters.oilPressure} onChange={e => updateSubfield("parameters", "oilPressure", e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-[9px] uppercase font-bold text-muted-foreground flex justify-between">
                    Suhu Mesin <span className="text-accent">{"< 95°C"}</span>
                  </Label>
                  <Input placeholder="°C" className="h-8 bg-background/40 text-xs" value={form.parameters.engineTemp} onChange={e => updateSubfield("parameters", "engineTemp", e.target.value)} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Fuel & Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                <Fuel className="h-4 w-4 text-primary" /> Konsumsi Bahan Bakar
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <Label className="text-[9px] uppercase font-bold text-muted-foreground">Awal (L)</Label>
                <Input placeholder="Liter" className="h-8 bg-background/40 text-xs" value={form.fuel.initial} onChange={e => updateSubfield("fuel", "initial", e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label className="text-[9px] uppercase font-bold text-muted-foreground">Akhir (L)</Label>
                <Input placeholder="Liter" className="h-8 bg-background/40 text-xs" value={form.fuel.final} onChange={e => updateSubfield("fuel", "final", e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label className="text-[9px] uppercase font-bold text-muted-foreground">Total (L)</Label>
                <Input placeholder="Liter" className="h-8 bg-background/40 text-xs" value={form.fuel.consumption} onChange={e => updateSubfield("fuel", "consumption", e.target.value)} />
              </div>
              <p className="col-span-3 text-[9px] text-muted-foreground italic font-medium">Est. Konsumsi 670 kVA: 140–165 L/jam (Full Load)</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Status Kondisi Mesin
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-white">Kondisi Umum</Label>
                <Select value={form.status.general} onValueChange={v => updateSubfield("status", "general", v)}>
                  <SelectTrigger className="h-8 w-32 bg-background/40 text-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Perhatian">Perhatian</SelectItem>
                    <SelectItem value="Abnormal">Abnormal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-white">Oli Mesin</Label>
                <Select value={form.status.oil} onValueChange={v => updateSubfield("status", "oil", v)}>
                  <SelectTrigger className="h-8 w-32 bg-background/40 text-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cukup">Cukup</SelectItem>
                    <SelectItem value="Perlu Tambah">Perlu Tambah</SelectItem>
                    <SelectItem value="Rendah Kritis">Rendah Kritis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-white">Air Radiator</Label>
                <Select value={form.status.coolant} onValueChange={v => updateSubfield("status", "coolant", v)}>
                  <SelectTrigger className="h-8 w-32 bg-background/40 text-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Perlu Tambah">Perlu Tambah</SelectItem>
                    <SelectItem value="Rendah Kritis">Rendah Kritis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-white">Solar Level</Label>
                <Select value={form.status.fuelLevel} onValueChange={v => updateSubfield("status", "fuelLevel", v)}>
                  <SelectTrigger className="h-8 w-32 bg-background/40 text-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="≥ 75%">≥ 75%</SelectItem>
                    <SelectItem value="50–75%">50–75%</SelectItem>
                    <SelectItem value="< 50%">{"< 50%"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-white">Filter Udara</Label>
                <Select value={form.status.airFilter} onValueChange={v => updateSubfield("status", "airFilter", v)}>
                  <SelectTrigger className="h-8 w-32 bg-background/40 text-[10px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bersih">Bersih</SelectItem>
                    <SelectItem value="Perlu Cek">Perlu Cek</SelectItem>
                    <SelectItem value="Perlu Ganti">Perlu Ganti</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-[9px] uppercase font-bold text-muted-foreground">Kebocoran</Label>
                <Input placeholder="Lokasi kebocoran..." className="h-8 bg-background/40 text-xs" value={form.status.leaks} onChange={e => updateSubfield("status", "leaks", e.target.value)} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notes & Signatures */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-border bg-card/40 backdrop-blur-sm border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                <History className="h-4 w-4 text-primary" /> 6. Catatan Teknis / Observasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Tuliskan anomali, tindakan yang diambil, atau informasi penting selama operasi..." 
                className="bg-background/50 border-border text-sm min-h-[150px]"
                value={form.notes}
                onChange={e => setForm({...form, notes: e.target.value})}
              />
            </CardContent>
          </Card>

          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2 uppercase italic tracking-widest">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 7. Verifikasi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground">Teknisi Pelaksana</Label>
                <div className="h-24 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px] my-2">
                  Signature Pad
                </div>
                <Input placeholder="Nama Teknisi" className="h-8 text-center text-xs bg-background/50" />
              </div>
              <div className="p-4 rounded-xl border-2 border-dashed border-border/50 bg-background/20 text-center opacity-50 grayscale">
                <Label className="text-[10px] uppercase font-bold text-muted-foreground">Supervisor / Kepala Teknik</Label>
                <div className="h-24 bg-white/5 rounded-lg border border-border flex items-center justify-center italic text-muted-foreground text-[10px] my-2">
                  Pending Signature
                </div>
                <Input placeholder="Approval Name" className="h-8 text-center text-xs bg-background/50" disabled />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Floating Actions */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-card/80 backdrop-blur-xl px-10 py-5 rounded-full border border-border shadow-[0_25px_50px_rgba(0,0,0,0.6)] z-50 transition-all hover:scale-105">
           <div className="flex flex-col items-center">
             <span className="text-[10px] font-bold text-muted-foreground uppercase">Current Load</span>
             <span className="text-lg font-bold font-mono text-white">
               {form.currents.l1 || "0"} A
             </span>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <div className="flex flex-col items-center">
             <span className="text-[10px] font-bold text-muted-foreground uppercase">Engine Status</span>
             <Badge variant="outline" className={cn("text-[10px] font-bold", form.status.general === "Normal" ? "border-emerald-500 text-emerald-500" : "border-amber-500 text-amber-500")}>
               {form.status.general}
             </Badge>
           </div>
           <Separator orientation="vertical" className="h-8 bg-border" />
           <Button onClick={handleSubmit} className="rounded-full bg-primary hover:bg-primary/90 px-10 electric-glow h-11 font-bold uppercase tracking-widest text-[11px]">
             Submit Running Log
           </Button>
        </div>
      </main>
    </div>
  )
}
