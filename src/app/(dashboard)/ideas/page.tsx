
"use client";

import { useState } from "react";
import { generateViralVideoIdeas, GenerateViralVideoIdeasOutput } from "@/ai/flows/generate-viral-video-ideas";
import { 
  Lightbulb, 
  Sparkles, 
  ArrowRight, 
  Star,
  History,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function IdeasPage() {
  const [niche, setNiche] = useState("");
  const [objective, setObjective] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateViralVideoIdeasOutput | null>(null);

  async function handleGenerate() {
    if (!niche || !objective) return;
    setLoading(true);
    try {
      const output = await generateViralVideoIdeas({ niche, objective });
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
          <h1 className="text-3xl font-headline font-bold">Viral Ideas Generator</h1>
          <p className="text-muted-foreground">Stop staring at a blank screen. Let AI find your next big hit.</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl">
          <History className="w-4 h-4" /> View History
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="premium-card lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Generator Input
            </CardTitle>
            <CardDescription>Tell us about your niche and goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="niche">Your Niche</Label>
              <Input 
                id="niche" 
                placeholder="e.g. Minimalist Home Decor" 
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="rounded-xl h-12 bg-muted/50 border-white/5"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="objective">Video Objective</Label>
              <Input 
                id="objective" 
                placeholder="e.g. Driving sales to TikTok Shop" 
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="rounded-xl h-12 bg-muted/50 border-white/5"
              />
            </div>
            <Button 
              className="w-full h-12 rounded-xl gap-2 font-bold" 
              onClick={handleGenerate}
              disabled={loading || !niche || !objective}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
              Generate Ideas
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {!result && !loading && (
            <div className="h-full min-h-[400px] border-2 border-dashed border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="p-6 bg-muted rounded-full">
                <Sparkles className="w-12 h-12 text-muted-foreground opacity-20" />
              </div>
              <div className="max-w-xs space-y-2">
                <h3 className="font-headline font-bold text-xl">Ready to spark?</h3>
                <p className="text-muted-foreground">Fill in the form on the left to generate viral content ideas tailored to your account.</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-1 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="premium-card animate-pulse">
                  <CardHeader className="h-32 bg-muted/50 rounded-t-2xl" />
                </Card>
              ))}
            </div>
          )}

          {result && (
            <div className="grid grid-cols-1 gap-6">
              {result.videoIdeas.map((idea, index) => (
                <Card key={index} className="premium-card overflow-hidden group">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-0 font-bold mb-2">
                        Idea #{index + 1}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm font-bold text-yellow-500">
                        <Star className="w-4 h-4 fill-yellow-500" />
                        {idea.viralityScore}/10 Virality
                      </div>
                    </div>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">{idea.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{idea.description}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" className="rounded-xl h-10 gap-2 border-white/10 hover:border-primary/50">
                        Copy Description
                      </Button>
                      <Button className="rounded-xl h-10 gap-2">
                        Use for Script <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
