"use client";

import { useState } from "react";
import { optimizeTikTokShopListing, OptimizeTikTokShopListingOutput } from "@/ai/flows/optimize-tiktok-shop-listing";
import { 
  ShoppingBag, 
  Sparkles, 
  Layout, 
  FileText, 
  Video, 
  Package, 
  Timer,
  CheckCircle2,
  Loader2,
  Copy,
  Plus,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/components/LanguageContext";

export default function ShopOptimizerPage() {
  const { language, t } = useLanguage();
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [keyFeatures, setKeyFeatures] = useState([""]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizeTikTokShopListingOutput | null>(null);

  const getLanguageName = (code: string) => {
    switch (code) {
      case 'FR': return 'French';
      case 'EN': return 'English';
      case 'ES': return 'Spanish';
      default: return 'French';
    }
  };

  const addFeature = () => setKeyFeatures([...keyFeatures, ""]);
  const updateFeature = (index: number, val: string) => {
    const newFeatures = [...keyFeatures];
    newFeatures[index] = val;
    setKeyFeatures(newFeatures);
  };
  const removeFeature = (index: number) => setKeyFeatures(keyFeatures.filter((_, i) => i !== index));

  async function handleOptimize() {
    if (!productName || !productDescription) return;
    setLoading(true);
    try {
      const output = await optimizeTikTokShopListing({
        productName,
        productDescription,
        targetAudience,
        keyFeatures: keyFeatures.filter(f => f.trim() !== ""),
        language: getLanguageName(language),
      });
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
          <h1 className="text-3xl font-headline font-bold">{t.shop.title}</h1>
          <p className="text-muted-foreground">{t.shop.desc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                {t.shop.details}
              </CardTitle>
              <CardDescription>{language === 'FR' ? 'Entrez les infos pour lancer l\'optimisation.' : 'Enter basic info to start optimization.'}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{language === 'FR' ? 'Nom du Produit' : 'Product Name'}</Label>
                <Input 
                  placeholder="e.g. Ergonomic Office Chair V2" 
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="rounded-xl h-12 bg-muted/50 border-white/5"
                />
              </div>
              <div className="space-y-2">
                <Label>{language === 'FR' ? 'Cible (Audience)' : 'Target Audience'}</Label>
                <Input 
                  placeholder="e.g. Remote workers with back pain" 
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="rounded-xl h-12 bg-muted/50 border-white/5"
                />
              </div>
              <div className="space-y-2">
                <Label>{language === 'FR' ? 'Description complète' : 'Full Description'}</Label>
                <Textarea 
                  placeholder="..." 
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  className="rounded-xl min-h-[120px] bg-muted/50 border-white/5 resize-none"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label>{language === 'FR' ? 'Points Forts' : 'Key Features'}</Label>
                  <Button variant="ghost" size="sm" onClick={addFeature} className="h-8 text-primary">
                    <Plus className="w-4 h-4 mr-1" /> {language === 'FR' ? 'Ajouter' : 'Add'}
                  </Button>
                </div>
                {keyFeatures.map((feature, i) => (
                  <div key={i} className="flex gap-2">
                    <Input 
                      placeholder={`Feature ${i + 1}`} 
                      value={feature}
                      onChange={(e) => updateFeature(i, e.target.value)}
                      className="rounded-xl bg-muted/50 border-white/5"
                    />
                    {keyFeatures.length > 1 && (
                      <Button variant="ghost" size="icon" onClick={() => removeFeature(i)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button 
                className="w-full h-14 rounded-xl font-bold bg-primary text-white text-lg gap-2"
                onClick={handleOptimize}
                disabled={loading || !productName}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {language === 'FR' ? 'Optimiser la fiche' : 'Optimize Listing'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          {!result && !loading && (
            <div className="h-full min-h-[500px] border-2 border-dashed border-white/5 rounded-[32px] flex flex-col items-center justify-center text-center p-8 space-y-4">
              <ShoppingBag className="w-16 h-16 text-muted-foreground opacity-10" />
              <div className="max-w-sm space-y-2">
                <h3 className="font-headline font-bold text-2xl">{language === 'FR' ? 'Contenu de Vente' : 'Sales-Ready Content'}</h3>
                <p className="text-muted-foreground">{language === 'FR' ? 'Générez des descriptions SEO, des scripts live et des déclencheurs FOMO.' : 'Fill in your product details and we\'ll generate SEO descriptions, live scripts, and FOMO triggers.'}</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-muted/50 rounded-[32px] animate-pulse" />
              ))}
            </div>
          )}

          {result && (
            <div className="space-y-6">
              <Tabs defaultValue="listing" className="w-full">
                <TabsList className="bg-muted p-1 rounded-xl h-14 w-full grid grid-cols-3">
                  <TabsTrigger value="listing" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-primary h-full">{t.shop.seo}</TabsTrigger>
                  <TabsTrigger value="live" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-cyan h-full">{t.shop.live}</TabsTrigger>
                  <TabsTrigger value="conversion" className="rounded-lg font-bold data-[state=active]:bg-background data-[state=active]:text-violet h-full">{t.shop.conversion}</TabsTrigger>
                </TabsList>

                <TabsContent value="listing" className="mt-6 space-y-6">
                  <Card className="premium-card">
                    <CardHeader className="flex flex-row items-center justify-between py-4">
                      <div className="flex items-center gap-2">
                        <Layout className="w-5 h-5 text-primary" />
                        <CardTitle className="text-lg">SEO Full Description</CardTitle>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result.seoDescription)}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/80 whitespace-pre-wrap leading-relaxed">{result.seoDescription}</p>
                    </CardContent>
                  </Card>

                  <Card className="premium-card">
                    <CardHeader className="flex flex-row items-center justify-between py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        <CardTitle className="text-lg">Short SEO Hook</CardTitle>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result.shortDescription)}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/90 font-medium italic">"{result.shortDescription}"</p>
                    </CardContent>
                  </Card>

                  <Card className="premium-card">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        Target Keywords
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {result.keywords.map(kw => (
                          <Badge key={kw} variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border-0 font-bold">{kw}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="live" className="mt-6">
                  <Card className="premium-card bg-gradient-to-br from-sidebar to-cyan/5">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Video className="w-6 h-6 text-cyan" />
                        <CardTitle className="text-xl">{t.shop.live}</CardTitle>
                      </div>
                      <Button size="sm" className="bg-cyan text-black hover:bg-cyan/90 gap-2" onClick={() => navigator.clipboard.writeText(result.liveStreamScript)}>
                        <Copy className="w-4 h-4" /> {t.common.copy}
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-black/20 p-6 rounded-2xl border border-white/5">
                        <p className="text-lg leading-relaxed whitespace-pre-wrap text-white/90">{result.liveStreamScript}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="conversion" className="mt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="premium-card border-violet/20">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-violet">
                          <Package className="w-5 h-5" />
                          Bundle Suggestions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {result.bundleSuggestions.map((bundle, i) => (
                          <div key={i} className="flex gap-3 items-center bg-white/5 p-4 rounded-xl">
                            <Plus className="w-4 h-4 text-violet" />
                            <span className="text-sm font-medium">{bundle}</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="premium-card border-destructive/20">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive">
                          <Timer className="w-5 h-5" />
                          FOMO Statements
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {result.fomoStatements.map((fomo, i) => (
                          <div key={i} className="flex gap-3 items-center bg-white/5 p-4 rounded-xl border-l-2 border-destructive">
                            <span className="text-sm font-medium italic">"{fomo}"</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
