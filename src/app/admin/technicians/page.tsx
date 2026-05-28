
"use client"

import { useState, useEffect } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/firebase/provider"
import { db } from "@/firebase"
import { collection, doc, setDoc, deleteDoc, onSnapshot, query } from "firebase/firestore"
import { UserPlus, Trash2, ShieldCheck, Mail, Loader2, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function TechnicianManagement() {
  const { isSuperAdmin, loading: authLoading } = useAuth()
  const [technicians, setTechnicians] = useState<{ email: string }[]>([])
  const [newEmail, setNewEmail] = useState("")
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !isSuperAdmin) {
      router.push("/")
      return
    }

    if (isSuperAdmin) {
      const q = query(collection(db, "authorized_users"))
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const list = snapshot.docs.map(doc => ({ email: doc.id }))
        setTechnicians(list)
        setLoading(false)
      })
      return () => unsubscribe()
    }
  }, [isSuperAdmin, authLoading, router])

  const handleAddTechnician = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newEmail || !newEmail.includes("@")) {
      toast({
        variant: "destructive",
        title: "Email Tidak Valid",
        description: "Mohon masukkan alamat email yang benar."
      })
      return
    }

    setIsSubmitting(true)
    try {
      await setDoc(doc(db, "authorized_users", newEmail.toLowerCase().trim()), {
        addedAt: new Date().toISOString()
      })
      setNewEmail("")
      toast({
        title: "Berhasil",
        description: `Teknisi ${newEmail} telah ditambahkan ke whitelist.`
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Menambahkan",
        description: "Terjadi kesalahan saat menyimpan data."
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteTechnician = async (email: string) => {
    if (!confirm(`Hapus akses untuk ${email}?`)) return

    try {
      await deleteDoc(doc(db, "authorized_users", email))
      toast({
        title: "Akses Dihapus",
        description: `Email ${email} telah dihapus dari sistem.`
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Menghapus",
        description: "Terjadi kesalahan saat menghapus data."
      })
    }
  }

  if (authLoading || loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background high-contrast-grid">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8 space-y-8">
        <header>
          <h1 className="text-3xl font-headline font-bold text-white uppercase tracking-tight">Manajemen Akses Teknisi</h1>
          <p className="text-muted-foreground mt-1">Kelola daftar email yang diizinkan mengakses portal RS Advent Bandung.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="border-border bg-card/40 backdrop-blur-sm h-fit">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-primary" /> Tambah Teknisi Baru
              </CardTitle>
              <CardDescription>Masukkan email Google teknisi untuk memberi izin akses.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddTechnician} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Alamat Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="teknisi@gmail.com" 
                      className="pl-9 bg-background/50"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 electric-glow"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
                  Otorisasi Email
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-border bg-card/40 backdrop-blur-sm overflow-hidden">
            <CardHeader className="bg-background/40">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" /> Teknisi Terotorisasi
              </CardTitle>
            </CardHeader>
            <Table>
              <TableHeader className="bg-background/60">
                <TableRow className="border-border">
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest">Email Terdaftar</TableHead>
                  <TableHead className="font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {technicians.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-32 text-center text-muted-foreground italic">
                      Belum ada teknisi yang didaftarkan.
                    </TableCell>
                  </TableRow>
                ) : (
                  technicians.map((tech) => (
                    <TableRow key={tech.email} className="border-border hover:bg-white/5 transition-colors group">
                      <TableCell className="font-medium text-white">{tech.email}</TableCell>
                      <TableCell>
                        <span className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Aktif
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 text-muted-foreground hover:text-red-500 p-0"
                          onClick={() => handleDeleteTechnician(tech.email)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-4">
          <AlertCircle className="h-6 w-6 text-amber-500 shrink-0" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-amber-500 uppercase">Catatan Keamanan Penting</p>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Penghapusan email dari daftar ini akan langsung mencabut akses teknisi tersebut secara real-time. 
              <b> Super Admin </b> tetap memiliki akses bypass tanpa harus terdaftar di tabel ini.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
