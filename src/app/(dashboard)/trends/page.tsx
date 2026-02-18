
"use client";

import { useState } from "react";
import { scanTikTokTrends, ScanTikTokTrendsOutput } from "@/ai/flows/scan-tiktok-trends-flow";
import { 
  TrendingUp, 
  Search, 
  Music, 
  Hash, 
  Sparkles,
  Zap,
  Loader2,
  RefreshCw,
  BarChart2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function TrendsPage() {
  const [niche, setNiche] = useState("");
  const [preferences, setPreferences] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanTikTokTrendsOutput | null>(null);

  async function handleScan() {
    if (!niche) return;
    setLoading(true);
    try {
      const output = await scanTikTokTrends({ niche, preferences });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Trend Scanner</h1>
          <p className="text-muted-foreground">Find what's hot before it peaks. Real-time niche scanning.</p>
        </div>
        <Button 
          variant="outline" 
          className="gap-2 rounded-xl"
          onClick={() => {
            setResult(null);
            setNiche("");
            setPreferences("");
          }}
        >
          <RefreshCw className="w-4 h-4" /> Reset Scan
        </Button>
      </div>

      {!result && !loading && (
        <Card className="premium-card max-w-2xl mx-auto overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-violet to-cyan" />
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Start New Trend Scan</CardTitle>
            <CardDescription>Deep-dive into TikTok's current algorithm trends.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Your Main Niche</Label>
              <Input 
                placeholder="e.g. Mechanical Keyboards" 
                className="h-12 rounded-xl bg-muted/50"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Specific Topics (Optional)</Label>
              <Input 
                placeholder="e.g. ASMR, building tutorials" 
                className="h-12 rounded-xl bg-muted/50"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
              />
            </div>
            <Button 
              className="w-full h-12 rounded-xl font-bold bg-primary text-white"
              onClick={handleScan}
              disabled={!niche}
            >
              Scan Live Trends
            </Button>
          </CardContent>
        </Card>
      )}

      {loading && (
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center py-20 space-y-8">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-headline font-bold">Analyzing TikTok Ecosystem...</h3>
            <p className="text-muted-foreground">Identifying trending hashtags, sounds, and content patterns in your niche.</p>
          </div>
          <div className="w-full max-w-md space-y-2">
            <Progress value={66} className="h-2" />
            <div className="flex justify-between text-xs font-bold text-muted-foreground">
              <span>SCRAPING SOUNDS</span>
              <span>66%</span>
            </div>
          </div>
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="w-5 h-5 text-primary" />
                Trending Hashtags
              </CardTitle>
              <CardDescription>Relevant tags spiking in popularity right now.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {result.trendingHashtags.map((tag) => (
                  <Badge key={tag} className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer px-4 py-2 rounded-full border-0 text-sm font-bold transition-all">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5 text-cyan" />
                Viral Sounds
              </CardTitle>
              <CardDescription>Audio tracks with high breakout potential.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.trendingSounds.map((sound, i) => (
                <div key={i} className="flex flex-col space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold flex items-center gap-2">
                      <Music className="w-3 h-3 text-cyan" />
                      {sound.name}
                    </span>
                    <span className="text-xs font-bold text-cyan">{sound.trendScore}% Hot</span>
                  </div>
                  <Progress value={sound.trendScore} className="h-1.5 bg-muted" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="premium-card lg:col-span-2 border-violet/20 bg-gradient-to-br from-sidebar to-violet/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-violet">
                <Sparkles className="w-6 h-6" />
                Personalized AI Opportunities
              </CardTitle>
              <CardDescription className="text-violet/60">Tailored recommendations based on the scan results.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.personalizedRecommendations.map((rec, i) => (
                  <div key={i} className="flex gap-4 items-start bg-background/50 p-6 rounded-[24px] border border-white/5 transition-all hover:border-violet/30 hover:shadow-lg hover:shadow-violet/5 group">
                    <div className="w-10 h-10 rounded-full bg-violet/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="w-5 h-5 text-violet fill-violet" />
                    </div>
                    <p className="text-lg leading-relaxed text-white/90">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
