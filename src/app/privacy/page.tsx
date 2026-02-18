
"use client";

import { useLanguage } from "@/components/LanguageContext";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background p-6 md:p-20">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link href="/">
          <Button variant="ghost" className="gap-2 mb-8">
            <ArrowLeft className="w-4 h-4" /> {t.nav.home}
          </Button>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary/10">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold">Privacy Policy</h1>
        </div>
        <p className="text-muted-foreground">Last updated: February 2024</p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">1. Data We Collect</h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information you provide directly to us (email, name) and information from your linked TikTok account (username, follower count, engagement metrics) through the TikTok Login Kit.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">2. How We Use Data</h2>
          <ul className="list-disc pl-6 text-muted-foreground space-y-2">
            <li>To personalize AI-generated scripts and video ideas.</li>
            <li>To provide detailed analytics of your TikTok performance.</li>
            <li>To improve our AI models for your specific niche.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">3. Data Sharing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell your personal data to third parties. We only share data with service providers necessary to operate our platform (like Google Firebase for hosting and database).
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">4. Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            You can disconnect your TikTok account at any time via your ViralForge profile settings. You may also request the deletion of your account and all associated data by contacting our support.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">5. Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions about this Privacy Policy, please contact us at: support@viralforge.app
          </p>
        </section>

        <footer className="pt-12 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">ViralForge ensures your TikTok data is used only for your own optimization.</p>
        </footer>
      </div>
    </div>
  );
}
