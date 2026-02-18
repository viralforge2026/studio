
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function PricingPage() {
  const router = useRouter();

  useEffect(() => {
    // Rediriger vers l'accueil car la tarification est désactivée
    router.replace("/");
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
      <p className="text-muted-foreground animate-pulse">Accès libre activé...</p>
    </div>
  );
}
