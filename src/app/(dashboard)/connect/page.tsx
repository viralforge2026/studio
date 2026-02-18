
"use client";

import { useState } from "react";
import { 
  User as UserIcon, 
  CheckCircle2, 
  ShieldCheck, 
  Zap,
  Info,
  Loader2,
  Camera
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser } from "@/firebase";

export default function ConnectPage() {
  const { user } = useUser();
  const [handle, setHandle] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaving(true);
    // Simulate saving handle to profile
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-headline font-bold">Mon Profil TikTok</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Entrez vos informations pour que l'IA personnalise ses recommandations selon votre audience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="premium-card">
          <CardHeader>
            <div className="w-16 h-16 bg-primary/20 rounded-[24px] flex items-center justify-center mb-4">
              <UserIcon className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Identité Créateur</CardTitle>
            <CardDescription>Liez votre nom d'utilisateur TikTok.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Nom d'utilisateur TikTok</Label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-muted-foreground font-bold">@</span>
                  <Input 
                    placeholder="votre_pseudo" 
                    className="pl-8 rounded-xl h-12 bg-muted/50"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                  />
                </div>
              </div>

              {saved ? (
                <div className="p-6 rounded-[24px] bg-green-500/10 border border-green-500/20 flex flex-col items-center gap-4 text-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-green-500">Profil Lié</h4>
                    <p className="text-xs text-green-500/80">@{handle}</p>
                  </div>
                  <Button variant="outline" className="w-full rounded-xl border-green-500/20 hover:bg-green-500/5 text-green-500" onClick={() => setSaved(false)}>
                    Modifier
                  </Button>
                </div>
              ) : (
                <Button 
                  className="w-full h-14 rounded-xl font-bold bg-primary hover:bg-primary/90 text-lg gap-2"
                  onClick={handleSave}
                  disabled={saving || !handle}
                >
                  {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 fill-white" />}
                  Enregistrer mon profil
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan" />
                Confidentialité
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                ViralForge utilise vos informations publiques pour analyser les tendances. Nous n'avons jamais accès à vos messages privés ou vos mots de passe.
              </p>
              <Alert className="bg-cyan/5 border-cyan/20">
                <Info className="w-4 h-4 text-cyan" />
                <AlertTitle className="text-cyan font-bold">Analyse IA</AlertTitle>
                <AlertDescription className="text-xs text-cyan/80">
                  En renseignant votre pseudo, l'IA pourra mieux comprendre votre style de contenu actuel.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <div className="p-8 rounded-[32px] bg-gradient-to-br from-sidebar to-violet/10 border border-violet/20">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-violet/20 rounded-xl">
                <Camera className="w-6 h-6 text-violet" />
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold mb-2">Analyse Visuelle</h3>
                <p className="text-muted-foreground text-sm">
                  Prochainement : Importez vos vidéos pour une analyse image par image de votre rétention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
