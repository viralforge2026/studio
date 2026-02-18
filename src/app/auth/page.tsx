
"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser, initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from "@/firebase";
import { useRouter } from "next/navigation";
import { Zap, Loader2, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function AuthPage() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push("/");
    }
  }, [user, isUserLoading, router]);

  const handleSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!auth) {
      toast({ variant: "destructive", title: "Erreur", description: "Le service d'authentification n'est pas prêt." });
      return;
    }
    if (!email || !password) {
      toast({ variant: "destructive", title: "Champs requis", description: "Veuillez entrer un email et un mot de passe." });
      return;
    }

    setLoading(true);
    try {
      await initiateEmailSignIn(auth, email, password);
      toast({ title: "Bienvenue !", description: "Connexion réussie." });
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erreur de connexion",
        description: error.message || "Identifiants incorrects.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!auth) {
      toast({ variant: "destructive", title: "Erreur", description: "Le service d'authentification n'est pas prêt." });
      return;
    }
    if (!email || !password) {
      toast({ variant: "destructive", title: "Champs requis", description: "Veuillez remplir tous les champs." });
      return;
    }

    setLoading(true);
    try {
      await initiateEmailSignUp(auth, email, password);
      toast({ title: "Compte créé !", description: "Bienvenue sur ViralForge." });
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Erreur d'inscription",
        description: error.message || "Impossible de créer le compte.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    if (!auth) return;
    setLoading(true);
    try {
      await initiateAnonymousSignIn(auth);
      toast({ title: "Mode Invité", description: "Vous explorez l'application en mode limité." });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md premium-card mb-8">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-primary p-2 rounded-xl mb-4 flex items-center justify-center">
            <Zap className="w-6 h-6 text-white fill-white" />
          </div>
          <CardTitle className="text-2xl font-headline">ViralForge AI</CardTitle>
          <CardDescription>Optimisez votre présence TikTok avec l'IA</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted p-1 h-12 rounded-xl">
              <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-background">Connexion</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-lg data-[state=active]:bg-background">Inscription</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="email" 
                      placeholder="votre@email.com" 
                      className="pl-10 h-12 rounded-xl bg-muted/50 border-white/5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Mot de passe</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10 h-12 rounded-xl bg-muted/50 border-white/5"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button 
                  className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90" 
                  type="submit" 
                  disabled={loading}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Se connecter"}
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="email" 
                      placeholder="votre@email.com" 
                      className="pl-10 h-12 rounded-xl bg-muted/50 border-white/5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Mot de passe (6 car. min)</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10 h-12 rounded-xl bg-muted/50 border-white/5"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button 
                  className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90" 
                  type="submit" 
                  disabled={loading}
                >
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Créer mon compte"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          <div className="mt-6">
            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Ou</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl border-white/10 hover:bg-white/5" 
              onClick={handleGuest} 
              disabled={loading}
            >
              Mode Invité
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <footer className="flex gap-6 text-sm text-muted-foreground">
        <Link href="/terms" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
          Conditions d'utilisation
        </Link>
        <Link href="/privacy" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
          Politique de confidentialité
        </Link>
      </footer>
    </div>
  );
}
