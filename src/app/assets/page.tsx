"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Search, Filter, History, Zap, Thermometer, ShieldCheck, ArrowRight, LayoutGrid, List } from "lucide-react"
import { cn } from "@/lib/utils"

const assets = [
  { id: "TX-001", name: "Main Transformer T1", type: "Transformer", health: 94, status: "Operational", lastMain: "Oct 12, 2023", location: "Substation Alpha" },
  { id: "SW-042", name: "HV Switchgear G42", type: "Switchgear", health: 88, status: "Warning", lastMain: "Sep 05, 2023", location: "Substation Alpha" },
  { id: "BP-102", name: "Data Center Breaker Panel", type: "Panel", health: 99, status: "Operational", lastMain: "Oct 20, 2023", location: "Building B, Floor 2" },
  { id: "UPS-01", name: "APC Industrial UPS 500kVA", type: "UPS", health: 76, status: "Critical", lastMain: "Aug 15, 2023", location: "IT Hub Basement" },
]

export default function AssetsPage() {
  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-white">Asset History Vault</h1>
            <p className="text-muted-foreground mt-1">Immutable records of all electrical infrastructure assets.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search serial numbers, models..." className="pl-9 bg-card/50 border-border w-72" />
            </div>
            <Button className="bg-primary hover:bg-primary/90">Add New Asset</Button>
          </div>
        </header>

        {/* Filters and View Toggles */}
        <div className="flex items-center justify-between bg-card/40 p-2 rounded-xl border border-border backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border-primary/20">All Assets (124)</Badge>
            <Badge variant="outline" className="px-3 py-1 border-border hover:border-primary transition-colors cursor-pointer">Critical (4)</Badge>
            <Badge variant="outline" className="px-3 py-1 border-border hover:border-primary transition-colors cursor-pointer">Due for Maintenance (12)</Badge>
          </div>
          <div className="flex items-center gap-1 border-l border-border pl-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary bg-primary/10"><LayoutGrid className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><List className="h-4 w-4" /></Button>
          </div>
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {assets.map((asset) => (
            <Card key={asset.id} className="group border-border bg-card/40 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
              <div className="aspect-video w-full bg-secondary overflow-hidden relative">
                <div className="absolute top-2 right-2 z-10">
                  <Badge variant="secondary" className={cn(
                    "font-bold uppercase text-[10px]",
                    asset.status === "Operational" ? "bg-emerald-500/20 text-emerald-500" : 
                    asset.status === "Warning" ? "bg-amber-500/20 text-amber-500" : "bg-red-500/20 text-red-500"
                  )}>
                    {asset.status}
                  </Badge>
                </div>
                <img 
                  src={`https://picsum.photos/seed/${asset.id}/400/225`} 
                  alt={asset.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary p-1 rounded-md">
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-mono text-xs font-bold text-white tracking-widest">{asset.id}</span>
                  </div>
                </div>
              </div>
              <CardHeader className="p-4 pb-0">
                <CardTitle className="text-lg font-headline font-bold text-white">{asset.name}</CardTitle>
                <CardDescription className="text-xs">{asset.location}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Health Score</span>
                    <div className="flex items-center gap-2">
                      <Progress value={asset.health} className="h-1.5 flex-1" />
                      <span className="text-xs font-bold text-white">{asset.health}%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">Last Inspected</span>
                    <p className="text-xs font-medium text-white">{asset.lastMain}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex gap-2">
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                    <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                    <History className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold text-primary hover:text-white hover:bg-primary uppercase tracking-widest p-0 px-2 group">
                    View Vault <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
