
"use client";

import { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Info, 
  Loader2, 
  TrendingUp, 
  LayoutDashboard,
  Zap,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/components/LanguageContext";
import { useUser, useFirestore, useMemoFirebase, useCollection } from "@/firebase";
import { doc, setDoc, collection, query, limit } from "firebase/firestore";
import { getTikTokAuthUrl } from "@/lib/tiktok";
import { useSearchParams } from "next/navigation";

export default function ConnectPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();
  const searchParams = useSearchParams();

  const [handle, setHandle] = useState("");
  const [followers, setFollowers] = useState("");
  const [engagement, setEngagement] = useState("");
  const [avgViews, setAvgViews] = useState("");
  const [saving, setSaving] = useState(false);

  // Check for success/error from TikTok callback
  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      toast({
        title: "TikTok Connecté !",
        description: "Votre compte a été lié avec succès (simulation).",
      });
    } else if (searchParams.get('error')) {
      toast({
        variant: "destructive",
        title: "Erreur TikTok",
        description: "La connexion a échoué ou a été annulée.",
      });
    }
  }, [searchParams, toast]);

  // Load existing data
  const connectionsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "users", user.uid, "tiktokConnections"), limit(1));
  }, [db, user]);

  const { data: connections, isLoading: isConnLoading } = useCollection(connectionsQuery);
  const activeConnection = connections?.[0];

  useEffect(() => {
    if (activeConnection) {
      setHandle(JSON.parse(activeConnection.profileData || '{}').username || "");
      setFollowers(activeConnection.followersCount.toString());
      setEngagement(activeConnection.engagementRate.toString());
      setAvgViews(activeConnection.totalViews.toString());
    }
  }, [activeConnection]);

  const handleTikTokLogin = () => {
    window.location.href = getTikTokAuthUrl();
  };

  const handleSaveStats = async () => {
    if (!handle || !user || !db) {
      toast({ variant: "destructive", title: "Erreur", description: "Nom d'utilisateur requis." });
      return;
    }
    setSaving(true);

    try {
      const connectionId = activeConnection?.id || "tiktok_profile";
      const connRef = doc(db, "users", user.uid, "tiktokConnections", connectionId);
      
      const data = {
        id: connectionId,
        userId: user.uid,
        tiktokUserId: handle,
        connectedAt: activeConnection?.connectedAt || new Date().toISOString(),
        accessToken: "manual_entry",
        refreshToken: "manual_entry",
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString(),
        isConnected: true,
        profileData: JSON.stringify({ username: handle, avatar: `https://picsum.photos/seed/${handle}/100/100` }),
        followersCount: parseInt(followers) || 0,
        engagementRate: parseFloat(engagement) || 0,
        totalViews: parseInt(avgViews) || 0,
        postingFrequency: "custom",
        lastSyncAt: new Date().toISOString(),
      };

      await setDoc(connRef, data, { merge: true });

      toast({
        title: "Profil mis à jour !",
        description: "Vos statistiques réelles ont été enregistrées.",
      });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Erreur", description: e.message });
    } finally {
      setSaving(false);
    }
  };

  if (isConnLoading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-headline font-bold">{t.profile.connectTitle}</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          {t.profile.connectDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="premium-card">
          <CardHeader>
            <div className="w-16 h-16 bg-primary/20 rounded-[24px] flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Données TikTok</CardTitle>
            <CardDescription>Entrez vos chiffres officiels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              className="w-full h-14 rounded-xl font-bold bg-[#000000] hover:bg-[#222222] text-white text-lg gap-3 mb-6"
              onClick={handleTikTokLogin}
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-1.13-.35-2.43-.2-3.41.44-.71.46-1.18 1.27-1.25 2.12-.02.32-.02.64.01.96.11.85.63 1.61 1.34 2.11.7.5 1.58.74 2.45.67.93-.03 1.84-.46 2.41-1.21.35-.44.57-.96.65-1.52.08-1.59.03-3.18.05-4.77V.02z"/>
              </svg>
              Se connecter avec TikTok
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Ou saisie manuelle</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Nom d'utilisateur</Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground font-bold">@</span>
                <Input 
                  placeholder="votre_pseudo" 
                  className="pl-8 rounded-xl h-12 bg-muted/50 border-white/5"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.profile.statsFollowers}</Label>
                <Input 
                  type="number"
                  placeholder="10000" 
                  className="rounded-xl h-12 bg-muted/50 border-white/5"
                  value={followers}
                  onChange={(e) => setFollowers(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.profile.statsEngagement}</Label>
                <Input 
                  type="number"
                  step="0.1"
                  placeholder="5.0" 
                  className="rounded-xl h-12 bg-muted/50 border-white/5"
                  value={engagement}
                  onChange={(e) => setEngagement(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t.profile.statsViews} (30j)</Label>
              <Input 
                type="number"
                placeholder="250000" 
                className="rounded-xl h-12 bg-muted/50 border-white/5"
                value={avgViews}
                onChange={(e) => setAvgViews(e.target.value)}
              />
            </div>
            <Button 
              className="w-full h-14 rounded-xl font-bold bg-primary hover:bg-primary/90 text-lg gap-2 mt-4"
              onClick={handleSaveStats}
              disabled={saving || !handle}
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
              {t.profile.btnConnect}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card bg-gradient-to-br from-sidebar to-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Analyse Précise
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                En connectant votre compte ou en entrant vos chiffres, l'IA adapte ses scripts à votre **audience réelle**. 
              </p>
              {activeConnection && (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <LayoutDashboard className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold">Profil Actif</h4>
                      <p className="text-xs text-muted-foreground">@{handle}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Alert className="bg-cyan/5 border-cyan/20">
            <AlertCircle className="w-4 h-4 text-cyan" />
            <AlertTitle className="text-cyan font-bold">Sécurité des données</AlertTitle>
            <AlertDescription className="text-xs text-cyan/80">
              Nous n'utilisons vos accès que pour lire vos statistiques publiques et améliorer vos suggestions de contenu.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
