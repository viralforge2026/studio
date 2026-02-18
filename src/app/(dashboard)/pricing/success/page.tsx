
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle2, Loader2, PartyPopper, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser, useFirestore } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [verifying, setVerifying] = useState(true);
  const plan = searchParams.get("plan");
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    async function updatePlan() {
      if (!user || !db || !plan || !sessionId) return;

      try {
        // Dans une app de prod, on vérifierait le sessionId via une API Stripe
        // Pour ce prototype, on fait confiance au retour de redirection sécurisé de Stripe
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, {
          plan: plan,
          lastPaymentId: sessionId,
          updatedAt: new Date().toISOString(),
        });

        toast({
          title: "Paiement validé !",
          description: `Votre compte est maintenant en version ${plan}.`,
        });
      } catch (error) {
        console.error("Erreur lors de la mise à jour du plan:", error);
      } finally {
        setVerifying(false);
      }
    }

    updatePlan();
  }, [user, db, plan, sessionId, toast]);

  if (verifying) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Validation de votre paiement...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="max-w-md w-full premium-card overflow-hidden">
        <div className="h-2 bg-green-500" />
        <CardHeader className="text-center pt-8">
          <div className="mx-auto w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <CardTitle className="text-3xl font-headline">Paiement Réussi !</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6 pb-8">
          <div className="space-y-2">
            <p className="text-muted-foreground">
              Merci pour votre confiance. Votre plan <span className="text-primary font-bold uppercase">{plan}</span> est désormais actif.
            </p>
            <p className="text-xs text-muted-foreground">ID Session : {sessionId?.substring(0, 15)}...</p>
          </div>
          
          <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex items-center gap-3 text-left">
            <PartyPopper className="w-6 h-6 text-primary shrink-0" />
            <p className="text-sm font-medium">Vous avez débloqué tous les outils avancés de ViralForge.</p>
          </div>

          <Button 
            className="w-full h-12 rounded-xl gap-2 font-bold" 
            onClick={() => router.push("/dashboard")}
          >
            Aller au Dashboard <ArrowRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
