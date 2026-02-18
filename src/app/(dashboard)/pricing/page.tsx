
"use client";

import { useState } from "react";
import { Check, Zap, Shield, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/LanguageContext";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { t } = useLanguage();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  const userRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "users", user.uid);
  }, [db, user]);

  const { data: userData } = useDoc(userRef);
  const currentPlan = userData?.plan || "Free";

  const plans = [
    {
      id: "Free",
      name: t.pricing.free,
      price: "0€",
      desc: "Pour tester la puissance de l'IA.",
      features: [t.pricing.features.ideas, t.pricing.features.scripts],
      icon: Shield,
      color: "text-muted-foreground",
    },
    {
      id: "Pro",
      name: t.pricing.pro,
      price: "19€",
      desc: "Idéal pour les créateurs sérieux.",
      features: [t.pricing.features.unlimitedIdeas, t.pricing.features.scripts, t.pricing.features.trends, t.pricing.features.shop],
      popular: true,
      icon: Zap,
      color: "text-primary",
    },
    {
      id: "Business",
      name: t.pricing.business,
      price: "49€",
      desc: "Pour les agences et les boutiques.",
      features: [t.pricing.features.unlimitedIdeas, t.pricing.features.scripts, t.pricing.features.trends, t.pricing.features.shop, t.pricing.features.support],
      icon: Star,
      color: "text-cyan",
    },
  ];

  const handleUpgrade = async (planId: string) => {
    if (!user || !db) return;
    if (planId === currentPlan) return;
    
    setLoading(planId);
    try {
      // Simulation d'un paiement Stripe réussi
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const docRef = doc(db, "users", user.uid);
      await setDoc(docRef, { plan: planId }, { merge: true });
      
      toast({
        title: "Félicitations !",
        description: `Vous êtes maintenant passé au plan ${planId}.`,
      });
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le plan.",
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-12 max-w-6xl mx-auto py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">{t.pricing.title}</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          {t.pricing.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card key={plan.id} className={cn(
            "premium-card relative flex flex-col",
            plan.popular && "border-primary ring-2 ring-primary/20 scale-105 z-10"
          )}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                {t.pricing.popular}
              </div>
            )}
            <CardHeader>
              <div className={cn("w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4", plan.color)}>
                <plan.icon className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.desc}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-headline font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/mois</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                className={cn(
                  "w-full h-12 rounded-xl font-bold transition-all",
                  plan.popular ? "bg-primary hover:bg-primary/90" : "bg-muted hover:bg-muted/80",
                  currentPlan === plan.id && "bg-green-500/10 text-green-500 hover:bg-green-500/10 cursor-default"
                )}
                onClick={() => handleUpgrade(plan.id)}
                disabled={!!loading || currentPlan === plan.id}
              >
                {loading === plan.id ? <Loader2 className="w-5 h-5 animate-spin" /> : 
                 currentPlan === plan.id ? t.pricing.current : t.pricing.subscribe}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
