
import DashboardLayout from "./(dashboard)/layout";
import { 
  Zap, 
  TrendingUp, 
  Lightbulb, 
  ShoppingBag, 
  ScrollText,
  ChevronRight,
  Plus,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils";

const quickTools = [
  {
    title: "Viral Ideas",
    desc: "Generate niche-specific content ideas",
    icon: Lightbulb,
    color: "text-primary",
    href: "/ideas",
    bg: "bg-primary/10"
  },
  {
    title: "Retention Scripts",
    desc: "Hook-Problem-Solution framework",
    icon: ScrollText,
    color: "text-cyan",
    href: "/scripts",
    bg: "bg-cyan/10"
  },
  {
    title: "Trend Scanner",
    desc: "Real-time hashtag & sound analysis",
    icon: TrendingUp,
    color: "text-violet",
    href: "/trends",
    bg: "bg-violet/10"
  },
  {
    title: "Shop Optimizer",
    desc: "SEO for TikTok Shop listings",
    icon: ShoppingBag,
    color: "text-green-400",
    href: "/shop",
    bg: "bg-green-400/10"
  }
];

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-sidebar via-sidebar to-primary/5 border border-white/5 p-8 md:p-12">
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
              <Zap className="w-3 h-3 fill-primary" />
              Creator AI Studio
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              Scale Your TikTok <span className="text-primary">Presence</span> with AI
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              From viral ideas to high-retention scripts and Shop optimization. ViralForge is your all-in-one TikTok growth platform.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/connect">
                <Button size="lg" className="rounded-xl h-14 px-8 text-base gap-2 group">
                  Connect TikTok
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-xl h-14 px-8 text-base border-white/10 hover:bg-white/5 transition-colors">
                View Roadmap
              </Button>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-primary hidden lg:block" />
        </section>

        {/* Quick Tools Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold">Quick Tools</h2>
            <Link href="/dashboard" className="text-primary hover:underline text-sm font-medium">View All History</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickTools.map((tool) => (
              <Link key={tool.title} href={tool.href}>
                <Card className="premium-card h-full group">
                  <CardHeader>
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", tool.bg)}>
                      <tool.icon className={cn("w-6 h-6", tool.color)} />
                    </div>
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                    <CardDescription>{tool.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors">
                      START NOW <ChevronRight className="w-3 h-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Account Summary */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 premium-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>TikTok Performance</CardTitle>
                <CardDescription>Connect your account to see real-time insights</CardDescription>
              </div>
              <Link href="/connect">
                <Button variant="outline" size="sm" className="rounded-lg gap-2">
                  <Plus className="w-4 h-4" /> Connect Account
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="h-64 flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 rounded-full bg-muted">
                <BarChart3 className="w-12 h-12 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground max-w-xs">No account connected. Connect your TikTok to track followers, engagement and more.</p>
            </CardContent>
          </Card>

          <Card className="premium-card">
            <CardHeader>
              <CardTitle>Usage Limits</CardTitle>
              <CardDescription>Free Plan Status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">AI Credits</span>
                  <span className="font-bold">2 / 10</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[20%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Trend Scans</span>
                  <span className="font-bold">1 / 3</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-cyan w-[33%]" />
                </div>
              </div>
              <Button className="w-full h-12 rounded-xl gap-2 font-bold bg-gradient-to-r from-primary to-violet">
                Upgrade to Pro
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
