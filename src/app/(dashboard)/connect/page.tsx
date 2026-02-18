
"use client";

import { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Loader2, 
  TrendingUp, 
  LayoutDashboard,
  Zap,
  AlertCircle,
  Save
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

export default function ConnectPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();

  const [handle, setHandle] = useState("");
  const [followers, setFollowers] = useState("");
  const [engagement, setEngagement] = useState("");
  const [avgViews, setAvgViews] = useState("");
  const [saving, setSaving] = useState(false);

  // Load existing data from Firestore
  const connectionsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "users", user.uid, "tiktokConnections"), limit(1));
  }, [db, user]);

  const { data: connections, isLoading: isConnLoading } = useCollection(connectionsQuery);
  const activeConnection = connections?.[0];

  useEffect(() => {
    if (activeConnection) {
      setHandle(JSON.parse(activeConnection.profileData || '{}').username || "");
      setFollowers(activeConnection.followersCount?.toString() || "");
      setEngagement(activeConnection.engagementRate?.toString() || "");
      setAvgViews(activeConnection.totalViews?.toString() || "");
    }
  }, [activeConnection]);

  const handleSaveStats = async () => {
    if (!handle || !user || !db) {
      toast({ 
        variant: "destructive", 
        title: "Erreur", 
        description: "Nom d'utilisateur requis." 
      });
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
        accessToken: "manual",
        refreshToken: "manual",
        expiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString(),
        isConnected: true,
        profileData: JSON.stringify({ 
          username: handle, 
          avatar: `https://picsum.photos/seed/${handle}/100/100` 
        }),
        followersCount: parseInt(followers) || 0,
        engagementRate: parseFloat(engagement) || 0,
        totalViews: parseInt(avgViews) || 0,
        postingFrequency: "custom",
        lastSyncAt: new Date().toISOString(),
      };

      await setDoc(connRef, data, { merge: true });

      toast({
        title: "Profil mis à jour !",
        description: "Vos statistiques réelles ont été enregistrées avec succès.",
      });
    } catch (e: any) {
      toast({ 
        variant: "destructive", 
        title: "Erreur", 
        description: e.message 
      });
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
            <CardTitle className="text-2xl">Configuration du Profil</CardTitle>
            <CardDescription>Entrez vos statistiques pour l'IA</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label>Nom d'utilisateur TikTok</Label>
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
                  placeholder="1000" 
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
              <Label>{t.profile.statsViews} (30 derniers jours)</Label>
              <Input 
                type="number"
                placeholder="25000" 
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
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {t.profile.btnConnect}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card bg-gradient-to-br from-sidebar to-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Pourquoi ces données ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                En entrant vos chiffres réels, l'IA ViralForge peut :
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Adapter vos **hooks** (accroches) à votre audience.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Prédire votre **potentiel viral** avec précision.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Optimiser votre stratégie de **TikTok Shop**.</span>
                </li>
              </ul>
              {activeConnection && (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <LayoutDashboard className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold">Profil Configuré</h4>
                      <p className="text-xs text-muted-foreground">@{handle}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Alert className="bg-cyan/5 border-cyan/20">
            <AlertCircle className="w-4 h-4 text-cyan" />
            <AlertTitle className="text-cyan font-bold">Sécurité</AlertTitle>
            <AlertDescription className="text-xs text-cyan/80">
              Ces données sont utilisées uniquement pour personnaliser vos suggestions de contenu par l'IA.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
