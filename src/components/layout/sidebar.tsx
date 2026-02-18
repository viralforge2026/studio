
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Home, 
  Lightbulb, 
  ScrollText, 
  TrendingUp, 
  ShoppingBag, 
  Link2, 
  BarChart3, 
  LogOut,
  Zap,
  CreditCard
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/firebase";
import { useLanguage } from "@/components/LanguageContext";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { t } = useLanguage();

  const navItems = [
    { icon: Home, label: t.nav.home, href: "/" },
    { icon: Lightbulb, label: t.nav.ideas, href: "/ideas" },
    { icon: ScrollText, label: t.nav.scripts, href: "/scripts" },
    { icon: TrendingUp, label: t.nav.trends, href: "/trends" },
    { icon: ShoppingBag, label: t.nav.shop, href: "/shop" },
    { icon: BarChart3, label: t.nav.dashboard, href: "/dashboard" },
    { icon: CreditCard, label: t.nav.pricing, href: "/pricing" },
    { icon: Link2, label: t.nav.profile, href: "/connect" },
  ];

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      router.push("/auth");
    }
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border hidden lg:flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-xl">
          <Zap className="w-6 h-6 text-white fill-white" />
        </div>
        <span className="font-headline text-xl font-bold tracking-tight text-foreground">
          ViralForge
        </span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <span
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium",
                pathname === item.href
                  ? "bg-sidebar-accent text-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-primary"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                pathname === item.href ? "text-primary" : "text-muted-foreground group-hover:text-primary"
              )} />
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive rounded-xl"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          {t.nav.logout}
        </Button>
      </div>
    </div>
  );
}
