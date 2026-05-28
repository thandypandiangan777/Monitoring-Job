'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { auth } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { ShieldCheck, LogIn, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/firebase/provider";
import { useEffect } from "react";
import RSAdventBandungLogo from "@/components/rs-advent-logo";

export default function LoginPage() {
  const { user, isAuthorized, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && isAuthorized) {
      router.push("/");
    }
  }, [user, isAuthorized, router]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background high-contrast-grid p-4">
      <Card className="w-full max-w-md border-border bg-card/40 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
        <CardHeader className="text-center space-y-4 pt-10">
          <div className="mx-auto flex justify-center mb-2">
             <RSAdventBandungLogo className="w-32 h-40" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-2xl font-headline font-bold text-white tracking-tight uppercase">
              RS Advent Bandung
            </CardTitle>
            <CardDescription className="text-xs font-bold text-primary uppercase tracking-[0.2em]">
              Maintenance Operations Portal
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-10 px-8">
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-3">
             <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Secured Access</span>
             </div>
             <p className="text-xs text-muted-foreground leading-relaxed">
               This system is restricted to authorized RS Advent Bandung technical personnel. Please use your corporate Google account to proceed.
             </p>
          </div>

          {user && !isAuthorized && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
               <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
               <div className="space-y-1">
                 <p className="text-xs font-bold text-red-500 uppercase">Access Denied</p>
                 <p className="text-[10px] text-red-400">Your email ({user.email}) is not on the authorized whitelist. Contact the IT Department for access.</p>
                 <Button variant="ghost" className="h-6 text-[9px] p-0 text-red-400 hover:text-white" onClick={() => auth.signOut()}>Sign Out</Button>
               </div>
            </div>
          )}

          <Button 
            onClick={handleLogin} 
            className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest electric-glow transition-all active:scale-[0.98]"
            disabled={loading}
          >
            <LogIn className="h-4 w-4 mr-2" />
            Technician Login
          </Button>
          
          <div className="flex flex-col items-center gap-1 pt-4 opacity-50">
            <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-[0.3em]">
              Rumah Sakit Advent Bandung
            </p>
            <p className="text-[8px] text-muted-foreground font-medium">
              Digital Maintenance Registry • Est. 1950
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}