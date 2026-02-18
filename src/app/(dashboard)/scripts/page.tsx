
"use client";

import { useState } from "react";
import { generateOptimizedTikTokScript, GenerateOptimizedTikTokScriptOutput } from "@/ai/flows/generate-optimized-tiktok-script";
import { 
  ScrollText, 
  Sparkles, 
  Copy, 
  History,
  Loader2,
  CheckCircle2,
  Zap,
  ShoppingCart,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ScriptsPage() {
  const [videoIdea, setVideoIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateOptimizedTikTokScriptOutput | null>(null);

  async function handleGenerate() {
    if (!videoIdea) return;
    setLoading(true);
    try {
      const output = await generateOptimizedTikTokScript({ videoIdea });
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
          <h1 className="text-3xl font-headline font-bold">Retention Script Studio</h1>
          <p className="text-muted-foreground">High-converting scripts designed with psychological hooks.</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl">
          <History className="w-4 h-4" /> History
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <Card className="premium-card h-fit sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan" />
                Script Focus
              </CardTitle>
              <CardDescription>Enter your core video idea or topic.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="idea">Video Concept</Label>
                <Textarea 
                  id="idea" 
                  placeholder="e.g. 5 reasons why this desk lamp will change your morning routine..." 
                  value={videoIdea}
                  onChange={(e) => setVideoIdea(e.target.value)}
                  className="rounded-xl min-h-[150px] bg-muted/50 border-white/5 resize-none"
                />
              </div>
              <Button 
                className="w-full h-12 rounded-xl gap-2 font-bold bg-cyan text-black hover:bg-cyan/90" 
                onClick={handleGenerate}
                disabled={loading || !videoIdea}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ScrollText className="w-5 h-5" />}
                Craft My Script
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          {!result && !loading && (
            <div className="h-full min-h-[500px] border-2 border-dashed border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center p-8 space-y-4">
              <ScrollText className="w-16 h-16 text-muted-foreground opacity-10" />
              <div className="max-w-sm space-y-2">
                <h3 className="font-headline font-bold text-2xl">The script starts here</h3>
                <p className="text-muted-foreground">Give us a concept, and we'll generate hook-driven scripts optimized for TikTok retention.</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="space-y-8 animate-pulse">
              <div className="h-64 bg-muted/50 rounded-[32px]" />
              <div className="h-96 bg-muted/50 rounded-[32px]" />
            </div>
          )}

          {result && (
            <div className="space-y-8">
              <Card className="premium-card border-cyan/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-cyan">
                    <TrendingUp className="w-5 h-5" />
                    Retention Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Alert className="bg-cyan/5 border-cyan/20 text-cyan">
                    <AlertCircle className="w-4 h-4 text-cyan" />
                    <AlertTitle className="font-bold">AI Insight</AlertTitle>
                    <AlertDescription className="text-white/80">{result.retentionAnalysis}</AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              <Tabs defaultValue="structure" className="w-full">
                <TabsList className="bg-muted p-1 rounded-xl h-14 w-full grid grid-cols-3">
                  <TabsTrigger value="structure" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-cyan h-full">Framework</TabsTrigger>
                  <TabsTrigger value="native" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-primary h-full">Organic (Native)</TabsTrigger>
                  <TabsTrigger value="sales" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-violet h-full">Sales (Direct)</TabsTrigger>
                </TabsList>
                
                <TabsContent value="structure" className="mt-6 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { label: "The Hook", content: result.hook, icon: Zap, color: "text-primary" },
                      { label: "The Problem", content: result.problem, icon: AlertCircle, color: "text-yellow-500" },
                      { label: "The Solution", content: result.solution, icon: CheckCircle2, color: "text-green-500" },
                      { label: "Social Proof", content: result.socialProof, icon: Sparkles, color: "text-violet" },
                      { label: "Call To Action", content: result.callToAction, icon: ShoppingCart, color: "text-cyan" }
                    ].map((step, i) => (
                      <Card key={i} className="premium-card hover:border-white/10">
                        <CardHeader className="py-4 flex flex-row items-center justify-between space-y-0">
                          <div className="flex items-center gap-3">
                            <step.icon className={cn("w-5 h-5", step.color)} />
                            <CardTitle className="text-sm uppercase tracking-widest">{step.label}</CardTitle>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => navigator.clipboard.writeText(step.content)}>
                            <Copy className="w-3.5 h-3.5" />
                          </Button>
                        </CardHeader>
                        <CardContent className="pb-6">
                          <p className="text-lg leading-relaxed">{step.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="native" className="mt-6">
                  <Card className="premium-card p-8 bg-gradient-to-br from-sidebar to-primary/5">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-headline font-bold">Organic TikTok Version</h3>
                      <Button className="rounded-xl gap-2" onClick={() => navigator.clipboard.writeText(result.nativeVersion)}>
                        <Copy className="w-4 h-4" /> Copy Full Script
                      </Button>
                    </div>
                    <p className="text-xl leading-relaxed whitespace-pre-wrap text-white/90">{result.nativeVersion}</p>
                  </Card>
                </TabsContent>

                <TabsContent value="sales" className="mt-6">
                  <Card className="premium-card p-8 bg-gradient-to-br from-sidebar to-violet/5">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-headline font-bold">Conversion-Focused Version</h3>
                      <Button className="rounded-xl gap-2 bg-violet hover:bg-violet/90" onClick={() => navigator.clipboard.writeText(result.salesVersion)}>
                        <Copy className="w-4 h-4" /> Copy Full Script
                      </Button>
                    </div>
                    <p className="text-xl leading-relaxed whitespace-pre-wrap text-white/90">{result.salesVersion}</p>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
