
"use client";

import { useState, useEffect } from "react";
import { 
  BarChart3, 
  Users, 
  Eye, 
  MessageSquare, 
  Zap, 
  TrendingUp, 
  Calendar,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  MoreVertical
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const data = [
  { name: "Day 1", views: 4000, engagement: 240 },
  { name: "Day 2", views: 3000, engagement: 139 },
  { name: "Day 3", views: 2000, engagement: 980 },
  { name: "Day 4", views: 2780, engagement: 390 },
  { name: "Day 5", views: 1890, engagement: 480 },
  { name: "Day 6", views: 2390, engagement: 380 },
  { name: "Day 7", views: 3490, engagement: 430 },
];

const stats = [
  { label: "Total Followers", value: "12,402", change: "+12%", icon: Users, color: "text-primary" },
  { label: "Recent Views", value: "48.5K", change: "+4%", icon: Eye, color: "text-cyan" },
  { label: "Eng. Rate", value: "8.2%", change: "+2.1%", icon: BarChart3, color: "text-violet" },
  { label: "Comments", value: "1,290", change: "+18%", icon: MessageSquare, color: "text-green-400" },
];

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Account Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive performance overview and AI insights.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl gap-2">
            <Calendar className="w-4 h-4" /> Last 7 Days
          </Button>
          <Button className="rounded-xl gap-2 bg-primary">
            <Zap className="w-4 h-4" /> Force Sync
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="premium-card">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge className="bg-green-500/10 text-green-500 border-0">{stat.change}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                <h3 className="text-3xl font-headline font-bold">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 premium-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>View Velocity</CardTitle>
              <CardDescription>Views over the last 7 days</CardDescription>
            </div>
            <MoreVertical className="w-5 h-5 text-muted-foreground cursor-pointer" />
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card bg-gradient-to-br from-sidebar to-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              AI Performance Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-6 py-8">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-white/5" strokeWidth="10" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
                <circle className="text-primary" strokeWidth="10" strokeDasharray={440} strokeDashoffset={440 - (440 * 82) / 100} strokeLinecap="round" stroke="currentColor" fill="transparent" r="70" cx="80" cy="80" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-headline font-bold">82</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">A- GRADE</span>
              </div>
            </div>
            <div className="text-center space-y-2">
              <h4 className="font-bold text-lg">Growth Potential: High</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your engagement rate is in the top 10% for your niche. Focus on posting at 7:00 PM EST for maximum reach.
              </p>
            </div>
            <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 gap-2">
              Full AI Analysis <ArrowUpRight className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="premium-card">
          <CardHeader>
            <CardTitle>Top Performing Content</CardTitle>
            <CardDescription>Based on engagement / view ratio</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { title: "5 Morning Routine Hacks...", views: "1.2M", eng: "12.4%", date: "2d ago" },
                { title: "Reviewing the New Desk...", views: "840K", eng: "9.8%", date: "5d ago" },
                { title: "Why your setup fails...", views: "410K", eng: "15.2%", date: "1w ago" },
              ].map((video, i) => (
                <div key={i} className="flex items-center justify-between p-6 hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-16 bg-muted rounded-lg overflow-hidden shrink-0">
                      <img src={`https://picsum.photos/seed/v${i}/100/150`} alt="Video thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-primary transition-colors">{video.title}</h4>
                      <p className="text-xs text-muted-foreground">{video.date} • {video.views} views</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-cyan">{video.eng}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Eng. Rate</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="premium-card">
          <CardHeader>
            <CardTitle>Recent AI Generations</CardTitle>
            <CardDescription>Your saved ideas and scripts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { type: "Idea", title: "Desk Organization Series", icon: Lightbulb, color: "text-primary" },
              { type: "Script", title: "Product Hook - V3", icon: ScrollText, color: "text-cyan" },
              { type: "Trend", title: "Tech ASMR Scan", icon: TrendingUp, color: "text-violet" },
              { type: "Shop", title: "Ergo Chair SEO", icon: ShoppingBag, color: "text-green-400" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-transparent hover:border-white/10 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg bg-background", item.color)}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm group-hover:text-primary transition-colors">{item.title}</h5>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{item.type}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
              </div>
            ))}
            <Button variant="ghost" className="w-full h-12 rounded-xl text-muted-foreground hover:text-primary">
              View All History
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Icons for the list
import { Lightbulb, ScrollText, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
