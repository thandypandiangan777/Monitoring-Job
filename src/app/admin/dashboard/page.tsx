
"use client"

import { useState, useMemo } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Filter, Download, Calendar, Zap, Fuel, Box, Activity, FileSpreadsheet, Loader2, Users } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import * as XLSX from "xlsx"
import { cn } from "@/lib/utils"

// Mock Data for Admin View
const mockReports = [
  { id: "REP-001", type: "Panel Inspection", asset: "LVMDP Main Floor", technician: "Sarah Connor", date: "2023-10-24", status: "PASS", score: "98%" },
  { id: "REP-002", type: "Genset Logbook", asset: "Genset 1 (670kVA)", technician: "Kyle Reese", date: "2023-10-24", status: "NORMAL", score: "-" },
  { id: "REP-003", type: "Transformer Inspection", asset: "TRF-1600-01", technician: "Marcus Wright", date: "2023-10-23", status: "WARNING", score: "84%" },
  { id: "REP-004", type: "Capacitor Bank", asset: "CAP-800-B1", technician: "Sarah Connor", date: "2023-10-22", status: "PASS", score: "100%" },
  { id: "REP-005", type: "Genset Checklist", asset: "Genset 2 (670kVA)", technician: "John Doe", date: "2023-10-21", status: "CRITICAL", score: "62%" },
]

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("All")
  const [isExporting, setIsExporting] = useState(false)
  const { toast } = useToast()

  const filteredReports = useMemo(() => {
    return mockReports.filter(report => {
      const matchesSearch = report.asset.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            report.technician.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = filterType === "All" || report.type === filterType
      return matchesSearch && matchesType
    })
  }, [searchTerm, filterType])

  const handleExportToExcel = () => {
    setIsExporting(true)
    setTimeout(() => {
      const worksheetData = filteredReports.map(r => ({
        "Report ID": r.id,
        "Inspection Type": r.type,
        "Asset Name": r.asset,
        "Technician": r.technician,
        "Date": r.date,
        "Overall Status": r.status,
        "Score": r.score
      }))

      const worksheet = XLSX.utils.json_to_sheet(worksheetData)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, "Maintenance Reports")
      
      // Customize column widths
      worksheet["!cols"] = [
        { wch: 15 }, { wch: 25 }, { wch: 25 }, { wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 10 }
      ]

      XLSX.writeFile(workbook, `SparkFlow_Reports_${new Date().toISOString().split('T')[0]}.xlsx`)
      setIsExporting(false)
      toast({
        title: "Export Successful",
        description: "Your maintenance reports have been exported to Excel."
      })
    }, 1000)
  }

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tight">Admin Operations Console</h1>
            <p className="text-muted-foreground mt-1 font-medium">Global oversight of electrical maintenance & infrastructure reports.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={handleExportToExcel} 
              disabled={isExporting}
              className="bg-emerald-600 hover:bg-emerald-500 electric-glow font-bold uppercase tracking-widest text-[11px] h-10 px-6"
            >
              {isExporting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <FileSpreadsheet className="h-4 w-4 mr-2" />}
              Export to Excel
            </Button>
          </div>
        </header>

        {/* Filters & KPI */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-3 border-border bg-card/40 backdrop-blur-sm p-4">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Search Assets / Technicians</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search serials, names..." 
                    className="pl-9 bg-background/50 border-border"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="w-full md:w-64 space-y-2">
                <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Filter By Category</Label>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="bg-background/50 border-border">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Categories</SelectItem>
                    <SelectItem value="Panel Inspection">Panel Inspection</SelectItem>
                    <SelectItem value="Genset Checklist">Genset Checklist</SelectItem>
                    <SelectItem value="Genset Logbook">Genset Logbook</SelectItem>
                    <SelectItem value="Transformer Inspection">Transformer Inspection</SelectItem>
                    <SelectItem value="Capacitor Bank">Capacitor Bank</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" className="border-border hover:bg-white/5 h-10 px-4">
                <Calendar className="h-4 w-4 mr-2" /> Date Range
              </Button>
            </div>
          </Card>
          
          <Card className="border-primary/20 bg-primary/5 p-6 flex flex-col justify-center items-center text-center">
             <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Live Feed</p>
             <p className="text-4xl font-headline font-bold text-white mb-1">{filteredReports.length}</p>
             <p className="text-xs text-muted-foreground">Reports Filtered</p>
          </Card>
        </div>

        {/* Data Table */}
        <Card className="border-border bg-card/40 backdrop-blur-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-background/60">
              <TableRow className="border-border">
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">ID</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Category</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Asset Name</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Technician</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Date</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Health</TableHead>
                <TableHead className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Status</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id} className="border-border hover:bg-white/5 transition-colors group">
                  <TableCell className="font-mono text-xs font-bold text-primary">{report.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {report.type === "Panel Inspection" && <Zap className="h-3 w-3 text-amber-500" />}
                      {report.type === "Genset Checklist" && <Fuel className="h-3 w-3 text-primary" />}
                      {report.type === "Transformer Inspection" && <Box className="h-3 w-3 text-emerald-500" />}
                      {report.type === "Capacitor Bank" && <Activity className="h-3 w-3 text-accent" />}
                      <span className="text-xs font-medium text-white">{report.type}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-semibold">{report.asset}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{report.technician}</TableCell>
                  <TableCell className="text-xs font-mono text-muted-foreground">{report.date}</TableCell>
                  <TableCell className="text-xs font-bold text-primary">{report.score}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "text-[9px] uppercase font-bold",
                      report.status === "PASS" || report.status === "NORMAL" ? "border-emerald-500 text-emerald-500 bg-emerald-500/5" :
                      report.status === "WARNING" ? "border-amber-500 text-amber-500 bg-amber-500/5" : "border-red-500 text-red-500 bg-red-500/5"
                    )}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-muted-foreground hover:text-white uppercase tracking-widest">
                      View Report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filteredReports.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-64 text-center text-muted-foreground italic">
                    No reports match the current filter criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>

        {/* Footer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border bg-card/40 backdrop-blur-sm p-6">
             <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Compliance Status</p>
             <div className="space-y-4">
                <div className="flex justify-between items-end">
                   <span className="text-xs font-medium">Global Operational Rate</span>
                   <span className="text-xl font-bold text-emerald-500">92%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500" style={{ width: '92%' }} />
                </div>
             </div>
          </Card>
          <Card className="border-border bg-card/40 backdrop-blur-sm p-6">
             <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Critical Findings</p>
             <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-red-500/10">
                   <Zap className="h-6 w-6 text-red-500" />
                </div>
                <div>
                   <p className="text-2xl font-bold text-white">2</p>
                   <p className="text-xs text-muted-foreground">Unresolved High Priority Issues</p>
                </div>
             </div>
          </Card>
          <Card className="border-border bg-card/40 backdrop-blur-sm p-6">
             <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Team Performance</p>
             <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10">
                   <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                   <p className="text-2xl font-bold text-white">12</p>
                   <p className="text-xs text-muted-foreground">Reports Submitted Today</p>
                </div>
             </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
