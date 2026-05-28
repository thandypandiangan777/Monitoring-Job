"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Zap, ClipboardCheck, AlertTriangle, CheckCircle2, Clock, Users, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts"

const stats = [
  { label: "Active Tasks", value: "14", icon: Clock, color: "text-primary", bg: "bg-primary/10" },
  { label: "Pending Inspections", value: "8", icon: AlertTriangle, color: "text-accent", bg: "bg-accent/10" },
  { label: "Completed Today", value: "27", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "Critical Issues", value: "2", icon: Zap, color: "text-red-500", bg: "bg-red-500/10" },
]

const recentTasks = [
  { id: "T-1042", asset: "Transformer T-01", technician: "Sarah Connor", status: "Ongoing", time: "15 mins ago", priority: "High" },
  { id: "T-1041", asset: "Breaker Panel B-04", technician: "Marcus Wright", status: "Completed", time: "1 hour ago", priority: "Medium" },
  { id: "T-1040", asset: "Main Switchgear", technician: "Sarah Connor", status: "Pending", time: "2 hours ago", priority: "High" },
  { id: "T-1039", asset: "UPS Rack 02", technician: "Kyle Reese", status: "Completed", time: "4 hours ago", priority: "Low" },
]

const chartData = [
  { name: 'Mon', completed: 12, pending: 4 },
  { name: 'Tue', completed: 15, pending: 6 },
  { name: 'Wed', completed: 18, pending: 2 },
  { name: 'Thu', completed: 14, pending: 8 },
  { name: 'Fri', completed: 22, pending: 3 },
  { name: 'Sat', completed: 10, pending: 1 },
  { name: 'Sun', completed: 8, pending: 2 },
]

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-white">Live Technician Dashboard</h1>
            <p className="text-muted-foreground mt-1">Real-time electrical infrastructure status monitoring.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right mr-4">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">System Health</p>
              <p className="text-sm font-bold text-emerald-500 flex items-center justify-end gap-1">
                98.4% Operational <ArrowUpRight className="h-3 w-3" />
              </p>
            </div>
            <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary py-1.5 px-3">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse mr-2" />
              Live Sync Active
            </Badge>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-border bg- card/40 backdrop-blur-sm overflow-hidden group hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={cn("p-3 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("h-6 w-6", stat.color)} />
                  </div>
                  <span className="text-3xl font-headline font-bold text-white">{stat.value}</span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Progress value={75} className="h-1 flex-1" />
                    <span className="text-[10px] text-muted-foreground font-bold">75%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="lg:col-span-2 border-border bg-card/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Weekly Productivity</CardTitle>
              <CardDescription>Maintenance task completion rate over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4775FF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4775FF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                    <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1A1C24', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="completed" stroke="#4775FF" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Active Technicians */}
          <Card className="border-border bg-card/40 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline">Live Team</CardTitle>
                <CardDescription>Currently active technicians</CardDescription>
              </div>
              <Users className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "Sarah Connor", area: "Zone A - Transformers", status: "Active", jobs: 4 },
                { name: "Marcus Wright", area: "Zone B - Switchgears", status: "On Break", jobs: 2 },
                { name: "Kyle Reese", area: "Zone C - Battery Room", status: "Active", jobs: 5 },
              ].map((tech) => (
                <div key={tech.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-bold text-primary group-hover:scale-110 transition-transform">
                      {tech.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{tech.name}</p>
                      <p className="text-xs text-muted-foreground">{tech.area}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className={cn(
                      "text-[10px] uppercase font-bold",
                      tech.status === "Active" ? "border-emerald-500/50 text-emerald-500 bg-emerald-500/5" : "border-amber-500/50 text-amber-500 bg-amber-500/5"
                    )}>
                      {tech.status}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground mt-1 font-bold">{tech.jobs} Tasks Today</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Tasks List */}
        <Card className="border-border bg-card/40 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-headline font-bold">Active Operations</CardTitle>
              <CardDescription>Real-time updates from field technicians</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase border-b border-border">
                  <tr>
                    <th className="px-6 py-4 font-bold">Task ID</th>
                    <th className="px-6 py-4 font-bold">Asset</th>
                    <th className="px-6 py-4 font-bold">Technician</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold">Priority</th>
                    <th className="px-6 py-4 font-bold">Last Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {recentTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                      <td className="px-6 py-4 font-mono font-bold text-primary">{task.id}</td>
                      <td className="px-6 py-4 font-medium text-white">{task.asset}</td>
                      <td className="px-6 py-4 text-muted-foreground">{task.technician}</td>
                      <td className="px-6 py-4">
                        <Badge variant="secondary" className={cn(
                          "rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase",
                          task.status === "Completed" ? "bg-emerald-500/10 text-emerald-500" :
                          task.status === "Ongoing" ? "bg-primary/10 text-primary animate-pulse" : "bg-muted text-muted-foreground"
                        )}>
                          {task.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={cn(
                          "border-transparent font-bold",
                          task.priority === "High" ? "text-red-400" :
                          task.priority === "Medium" ? "text-accent" : "text-muted-foreground"
                        )}>
                          {task.priority}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground text-xs italic">{task.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
