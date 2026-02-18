
"use client";

import { useState } from "react";
import { 
  Link2, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Zap,
  ChevronRight,
  Info,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ConnectPage() {
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    // Simulate OAuth redirect
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-headline font-bold">TikTok Integration</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Connect your account to unlock personalized AI analysis and real-time performance tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="premium-card">
          <CardHeader>
            <div className="w-16 h-16 bg-primary/20 rounded-[24px] flex items-center justify-center mb-4">
              <Link2 className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Connect via OAuth 2.0</CardTitle>
            <CardDescription>ViralForge uses official TikTok APIs to keep your data secure.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-sm text-muted-foreground">Retrieve followers and views stats automatically.</span>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-sm text-muted-foreground">Analyze your top performing videos for content gaps.</span>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                <span className="text-sm text-muted-foreground">Get recommended posting times based on your audience.</span>
              </div>
            </div>

            {connected ? (
              <div className="p-6 rounded-[24px] bg-green-500/10 border border-green-500/20 flex flex-col items-center gap-4 text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-green-500">Account Connected</h4>
                  <p className="text-xs text-green-500/80">@creator_username</p>
                </div>
                <Button variant="outline" className="w-full rounded-xl border-green-500/20 hover:bg-green-500/5 text-green-500" onClick={() => setConnected(false)}>
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button 
                className="w-full h-14 rounded-xl font-bold bg-primary hover:bg-primary/90 text-lg gap-2"
                onClick={handleConnect}
                disabled={connecting}
              >
                {connecting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 fill-white" />}
                Connect My Account
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                We never store your TikTok password. Authentication is handled directly by TikTok's secure servers. You can revoke access at any time from your TikTok settings or this dashboard.
              </p>
              <Alert className="bg-cyan/5 border-cyan/20">
                <Info className="w-4 h-4 text-cyan" />
                <AlertTitle className="text-cyan font-bold">Permissions</AlertTitle>
                <AlertDescription className="text-xs text-cyan/80">
                  ViralForge requests Read-Only access to your analytics and content metadata. We do not post on your behalf.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <div className="p-8 rounded-[32px] bg-gradient-to-br from-sidebar to-violet/10 border border-violet/20">
            <h3 className="text-xl font-headline font-bold mb-2">Pro Benefit</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Connect multiple accounts and manage your entire TikTok portfolio from one centralized AI studio.
            </p>
            <Button variant="link" className="p-0 h-auto text-violet font-bold gap-1 group">
              Upgrade to Pro <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
