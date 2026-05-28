
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Zap, 
  ClipboardCheck, 
  PlusSquare, 
  Fuel, 
  Box, 
  Activity, 
  NotebookTabs, 
  ShieldAlert, 
  LogOut,
  UserCog
} from "lucide-react"
import { cn } from "@/lib/utils"
import { auth } from "@/firebase"
import { useAuth } from "@/firebase/provider"
import RSAdventBandungLogo from "./rs-advent-logo"

const navItems = [
  { icon: LayoutDashboard, label: "Live Dashboard", href: "/" },
  { icon: ShieldAlert, label: "Admin Panel", href: "/admin/dashboard" },
  { icon: UserCog, label: "Manajemen Teknisi", href: "/admin/technicians", superAdminOnly: true },
  { icon: PlusSquare, label: "New Panel Inspection", href: "/inspections/new" },
  { icon: NotebookTabs, label: "Genset Logbook", href: "/inspections/genset-log" },
  { icon: Fuel, label: "Genset Checklist", href: "/inspections/genset" },
  { icon: Box, label: "Transformer & Kubikel", href: "/inspections/transformer" },
  { icon: Activity, label: "Capacitor Bank", href: "/inspections/capacitor-bank" },
  { icon: ClipboardCheck, label: "Maintenance Tasks", href: "/tasks" },
  { icon: Zap, label: "Asset Vault", href: "/assets" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { isSuperAdmin } = useAuth()

  return (
    <div className="w-64 border-r border-border bg-card/50 backdrop-blur-md flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <RSAdventBandungLogo className="w-10 h-12" />
          <div className="flex flex-col">
            <span className="text-sm font-headline font-bold text-white tracking-tight uppercase leading-none mb-1">
              RS Advent
            </span>
            <span className="text-[10px] text-primary font-bold tracking-widest uppercase">
              Bandung
            </span>
          </div>
        </div>
        <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest border-t border-border pt-4">
          Electrical Infrastructure
        </p>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          if (item.superAdminOnly && !isSuperAdmin) return null;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group relative",
                pathname === item.href 
                  ? "bg-primary/10 text-primary font-semibold" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "h-4 w-4 transition-transform group-hover:scale-110",
                pathname === item.href ? "text-primary" : "text-muted-foreground group-hover:text-primary"
              )} />
              <span className="text-xs font-medium uppercase tracking-wider">{item.label}</span>
              {pathname === item.href && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
              )}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <button
          onClick={() => auth.signOut()}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-muted-foreground hover:text-red-400 transition-colors mb-2 group"
        >
          <LogOut className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-xs font-bold uppercase tracking-wider">Sign Out</span>
        </button>
        <div className="p-3 rounded-xl bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-[10px]">
              {isSuperAdmin ? "SA" : "AD"}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-white uppercase leading-none mb-1">
                {isSuperAdmin ? "Super Admin" : "Advent Tech"}
              </span>
              <span className="text-[9px] text-muted-foreground font-medium uppercase tracking-tighter">
                {isSuperAdmin ? "Global Access" : "Authorized Unit"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
