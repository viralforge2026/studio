
"use client";

import { useState, useEffect } from "react";
import { 
  BarChart3, 
  Users, 
  Eye, 
  Zap, 
  TrendingUp, 
  Sparkles,
  ArrowUpRight,
  Link2,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";
import { useUser, useFirestore, useMemoFirebase, useCollection } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/LanguageContext";

const defaultData = [
  { name: "Day 1", views: 4000 },
  { name: "Day 2", views: 3000 },
  { name: "Day 3", views: 5000 },
  { name: "Day 4", views: 2780 },
  { name: "Day 5", views: 5890 },
  { name: "Day 6", views: 8390 },
  { name: "Day 7", views: 12490 },
];

export default function DashboardPage() {
  const { t } = useLanguage();
  const { user } = useUser();
  const db = useFirestore();

  // Load existing profile stats
  const connectionsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(collection(db, "users", user.uid, "tiktokConnections"), limit(1));
  }, [db, user]);

  const { data: connections, isLoading: isConnLoading } = useCollection(connectionsQuery);
  const conn = connections?.[0];

  const stats = [
    { label: t.profile.statsFollowers, value: conn?.followersCount?.toLocaleString() || "---", change: conn ? "+12%" : "---", icon: Users, color: "text-primary" },
    { label: t.profile.statsViews, value: conn ? `${(conn.totalViews / 1000).toFixed(0)}K` : "---", change: conn ? "+4%" : "---", icon: Eye, color: "text-cyan" },
    { label: t.profile.statsEngagement, value: conn ? `${conn.engagementRate}%` : "---", change: conn ? "+2.1%" : "---", icon: BarChart3, color: "text-violet" },
    { label: "Viral Score", value: conn ? `${Math.floor(Math.random() * 20) + 70}/100` : "---", change: "NEW", icon: Zap, color: "text-green-400" },
  ];

  if (isConnLoading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">{t.nav.dashboard}</h1>
          <p className="text-muted-foreground">
            {conn ? `Performance de @${JSON.parse(conn.profileData || '{}').username}` : "Configurez votre profil pour débloquer l'analyse."}
          </p>
        </div>
        {!conn && (
          <Link href="/connect">
            <Button className="rounded-xl gap-2 bg-primary">
              <Link2 className="w-4 h-4" /> {t.home.ctaLink}
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="premium-card">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                {conn && <Badge className="bg-green-500/10 text-green-500 border-0">{stat.change}</Badge>}
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                <h3 className="text-3xl font-headline font-bold">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 premium-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Estimation de Portée</CardTitle>
              <CardDescription>Vues projetées basées sur vos stats réelles</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={defaultData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card bg-gradient-to-br from-sidebar to-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Recommandation IA
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-6 py-8">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-white/5" strokeWidth="10" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
                <circle className="text-primary" strokeWidth="10" strokeDasharray={440} strokeDashoffset={440 - (440 * (conn ? 82 : 0)) / 100} strokeLinecap="round" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-headline font-bold">{conn ? 82 : 0}</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{conn ? "A- GRADE" : "N/A"}</span>
              </div>
            </div>
            <div className="text-center space-y-2">
              <h4 className="font-bold text-lg">Potentiel : {conn ? "Élevé" : "Configurez"}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed px-4">
                {conn ? `Avec vos ${conn.followersCount.toLocaleString()} abonnés, vous devriez viser des hooks de 2 secondes max.` : "Liez vos statistiques réelles pour recevoir des conseils personnalisés."}
              </p>
            </div>
            {!conn ? (
              <Link href="/connect" className="w-full">
                <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 gap-2">
                  Paramétrer mes stats <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 gap-2">
                Analyse Complète <ArrowUpRight className="w-4 h-4" />
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
