
"use client";

import { useState, useEffect } from "react";
import { 
  User as UserIcon, 
  CheckCircle2, 
  ShieldCheck, 
  Zap,
  Info,
  Loader2,
  ExternalLink,
  Users,
  Eye,
  BarChart3,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/components/LanguageContext";
import { useUser, useFirestore, useMemoFirebase, useCollection } from "@/firebase";
import { doc, setDoc, collection, serverTimestamp, query, where, limit } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function ConnectPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();

  const [handle, setHandle] = useState("");
  const [connecting, setConnecting] = useState(false);

  // Load existing connection
  const connectionsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "users", user.uid, "tiktokConnections"), limit(1));
  }, [db, user]);

  const { data: connections, isLoading: isConnLoading } = useCollection(connectionsQuery);
  const activeConnection = connections?.[0];

  const handleSimulateTikTokLogin = async () => {
    if (!handle || !user || !db) return;
    setConnecting(true);

    // Simulate TikTok OAuth Flow delay
    setTimeout(async () => {
      try {
        const connectionId = handle.replace(/\W/g, '') + "_sim";
        const connRef = doc(db, "users", user.uid, "tiktokConnections", connectionId);
        
        const mockData = {
          id: connectionId,
          userId: user.uid,
          tiktokUserId: connectionId,
          connectedAt: new Date().toISOString(),
          accessToken: "mock_token_" + Math.random().toString(36),
          refreshToken: "mock_refresh_" + Math.random().toString(36),
          expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
          isConnected: true,
          profileData: JSON.stringify({ username: handle, avatar: `https://picsum.photos/seed/${handle}/100/100` }),
          followersCount: Math.floor(Math.random() * 50000) + 1000,
          engagementRate: (Math.random() * 10 + 2).toFixed(1),
          totalViews: Math.floor(Math.random() * 500000) + 50000,
          postingFrequency: "3-5 times a week",
          lastSyncAt: new Date().toISOString(),
        };

        await setDoc(connRef, mockData);

        toast({
          title: "TikTok lié avec succès !",
          description: `ViralForge a maintenant accès aux statistiques de @${handle}.`,
        });
      } catch (e: any) {
        toast({ variant: "destructive", title: "Erreur", description: e.message });
      } finally {
        setConnecting(false);
      }
    }, 2000);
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
              <UserIcon className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">TikTok Auth</CardTitle>
            <CardDescription>Connexion sécurisée via OAuth 2.0</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!activeConnection ? (
              <div className="space-y-4">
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
                <Button 
                  className="w-full h-14 rounded-xl font-bold bg-primary hover:bg-primary/90 text-lg gap-2"
                  onClick={handleSimulateTikTokLogin}
                  disabled={connecting || !handle}
                >
                  {connecting ? <Loader2 className="w-5 h-5 animate-spin" /> : <ExternalLink className="w-5 h-5" />}
                  {t.profile.btnConnect}
                </Button>
                <p className="text-[10px] text-center text-muted-foreground">
                  En cliquant, vous serez redirigé vers TikTok pour autoriser l'accès.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
                    <img src={`https://picsum.photos/seed/${activeConnection.tiktokUserId}/100/100`} alt="Avatar" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">@{JSON.parse(activeConnection.profileData || '{}').username || activeConnection.tiktokUserId}</h4>
                    <p className="text-xs text-green-500 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Connecté
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 bg-muted/50 rounded-xl text-center">
                    <Users className="w-4 h-4 mx-auto mb-1 text-primary" />
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">{t.profile.statsFollowers}</p>
                    <p className="font-bold">{activeConnection.followersCount.toLocaleString()}</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-xl text-center">
                    <BarChart3 className="w-4 h-4 mx-auto mb-1 text-cyan" />
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">{t.profile.statsEngagement}</p>
                    <p className="font-bold">{activeConnection.engagementRate}%</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-xl text-center">
                    <Eye className="w-4 h-4 mx-auto mb-1 text-violet" />
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">{t.profile.statsViews}</p>
                    <p className="font-bold">{(activeConnection.totalViews / 1000).toFixed(0)}K</p>
                  </div>
                </div>

                <Button variant="outline" className="w-full rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5">
                  {t.profile.btnDisconnect}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan" />
                Protection des Données
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                ViralForge utilise les API officielles de TikTok. Nous n'avons jamais accès à vos messages privés ni à vos mots de passe.
              </p>
              <Alert className="bg-cyan/5 border-cyan/20">
                <Info className="w-4 h-4 text-cyan" />
                <AlertTitle className="text-cyan font-bold">Permissions Requises</AlertTitle>
                <AlertDescription className="text-xs text-cyan/80">
                  Nous demandons l'accès en lecture seule à vos statistiques de profil et de vidéos pour alimenter nos algorithmes d'analyse.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
          
          <Card className="premium-card bg-gradient-to-br from-sidebar to-primary/5">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold">Analyse Booster</h4>
                <p className="text-xs text-muted-foreground">Une fois lié, vos idées et scripts seront 3x plus précis.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
