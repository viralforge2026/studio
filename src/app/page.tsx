
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import DashboardLayout from "./(dashboard)/layout";
import { 
  Zap, 
  TrendingUp, 
  Lightbulb, 
  ShoppingBag, 
  ScrollText,
  ChevronRight,
  Plus,
  BarChart3,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/LanguageContext";
import { doc } from "firebase/firestore";

export default function Home() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const { t } = useLanguage();

  const userRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "users", user.uid);
  }, [db, user]);

  const { data: userData } = useDoc(userRef);
  const currentPlan = userData?.plan || "Free";

  const quickTools = [
    {
      title: t.nav.ideas,
      desc: t.ideas.desc,
      icon: Lightbulb,
      color: "text-primary",
      href: "/ideas",
      bg: "bg-primary/10"
    },
    {
      title: t.nav.scripts,
      desc: t.scripts.desc,
      icon: ScrollText,
      color: "text-cyan",
      href: "/scripts",
      bg: "bg-cyan/10"
    },
    {
      title: t.nav.trends,
      desc: t.trends.desc,
      icon: TrendingUp,
      color: "text-violet",
      href: "/trends",
      bg: "bg-violet/10"
    },
    {
      title: t.nav.shop,
      desc: t.shop.desc,
      icon: ShoppingBag,
      color: "text-green-400",
      href: "/shop",
      bg: "bg-green-400/10"
    }
  ];

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/auth");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-12">
        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-sidebar via-sidebar to-primary/5 border border-white/5 p-8 md:p-12">
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
              <Zap className="w-3 h-3 fill-primary" />
              Studio Créateur AI
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              {t.home.heroTitle} <span className="text-primary">{t.home.heroSpan}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              {t.home.heroDesc}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/connect">
                <Button size="lg" className="rounded-xl h-14 px-8 text-base gap-2 group">
                  {t.home.ctaLink}
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold">{t.home.quickTools}</h2>
            <Link href="/dashboard" className="text-primary hover:underline text-sm font-medium">Dashboard</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTools.map((tool) => (
              <Link key={tool.title} href={tool.href}>
                <Card className="premium-card h-full group">
                  <CardHeader>
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", tool.bg)}>
                      <tool.icon className={cn("w-6 h-6", tool.color)} />
                    </div>
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{tool.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors">
                      {t.common.generate.toUpperCase()} <ChevronRight className="w-3 h-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 premium-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t.home.statsTitle}</CardTitle>
                <CardDescription>{t.home.statsDesc}</CardDescription>
              </div>
              <Link href="/connect">
                <Button variant="outline" size="sm" className="rounded-lg gap-2">
                  <Plus className="w-4 h-4" /> Profil
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="h-64 flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 rounded-full bg-muted">
                <BarChart3 className="w-12 h-12 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground max-w-xs">{t.home.statsDesc}</p>
            </CardContent>
          </Card>

          <Card className="premium-card">
            <CardHeader>
              <CardTitle>{t.home.usageTitle}</CardTitle>
              <CardDescription>Plan {currentPlan}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Crédits AI</span>
                  <span className="font-bold">{currentPlan === 'Free' ? '2 / 10' : 'Illimité'}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={cn("h-full bg-primary", currentPlan === 'Free' ? "w-[20%]" : "w-full")} />
                </div>
              </div>
              <Link href="/pricing" className="block w-full">
                <Button className="w-full h-12 rounded-xl gap-2 font-bold bg-gradient-to-r from-primary to-violet">
                  {currentPlan === 'Free' ? t.home.upgrade : "Voir mon plan"}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
