
"use client";

import { useLanguage } from "@/components/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background p-6 md:p-20">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link href="/">
          <Button variant="ghost" className="gap-2 mb-8">
            <ArrowLeft className="w-4 h-4" /> {t.nav.home}
          </Button>
        </Link>
        
        <h1 className="text-4xl font-headline font-bold">Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: February 2024</p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing ViralForge, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">2. Use License</h2>
          <p className="text-muted-foreground leading-relaxed">
            ViralForge provides AI-powered tools for content generation. The AI-generated output is for your personal or commercial use on TikTok. You are responsible for ensuring your content complies with TikTok's community guidelines.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">3. TikTok Integration</h2>
          <p className="text-muted-foreground leading-relaxed">
            ViralForge uses official TikTok APIs to provide analytics and content insights. By linking your TikTok account, you authorize ViralForge to access your public profile data and video statistics as permitted by the TikTok authorization screen.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">4. Limitations</h2>
          <p className="text-muted-foreground leading-relaxed">
            ViralForge shall not be held liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the services.
          </p>
        </section>

        <footer className="pt-12 border-t border-border">
          <p className="text-sm text-muted-foreground">© 2024 ViralForge. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
