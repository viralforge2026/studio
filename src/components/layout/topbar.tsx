
"use client";

import { Bell, Search, Menu, Zap, Globe, LogOut, User as UserIcon, Settings, Home, Lightbulb, ScrollText, TrendingUp, ShoppingBag, BarChart3, Link2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { useAuth, useUser } from "@/firebase";
import { useLanguage } from "@/components/LanguageContext";

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push("/auth");
    }
  };

  const navItems = [
    { icon: Home, label: t.nav.home, href: "/" },
    { icon: Lightbulb, label: t.nav.ideas, href: "/ideas" },
    { icon: ScrollText, label: t.nav.scripts, href: "/scripts" },
    { icon: TrendingUp, label: t.nav.trends, href: "/trends" },
    { icon: ShoppingBag, label: t.nav.shop, href: "/shop" },
    { icon: BarChart3, label: t.nav.dashboard, href: "/dashboard" },
    { icon: Link2, label: t.nav.profile, href: "/connect" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-morphism px-6 py-4 flex items-center justify-between">
      <div className="lg:hidden flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-sidebar border-sidebar-border p-0 w-72">
            <SheetHeader className="p-6 border-b border-sidebar-border text-left">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-xl">
                  <Zap className="w-6 h-6 text-white fill-white" />
                </div>
                <SheetTitle className="font-headline text-xl font-bold tracking-tight text-foreground">
                  ViralForge
                </SheetTitle>
              </div>
            </SheetHeader>
            <nav className="px-4 py-6 space-y-1">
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
          </SheetContent>
        </Sheet>
        <span className="font-headline text-lg font-bold">ViralForge</span>
      </div>

      <div className="hidden md:flex items-center bg-muted/50 rounded-full px-4 w-96 border border-white/5">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input 
          className="border-0 bg-transparent focus-visible:ring-0 placeholder:text-muted-foreground h-10" 
          placeholder={t.common.loading.replace('...', '')} 
        />
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold">
              <Globe className="w-4 h-4" />
              {language}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLanguage("FR")}>Français</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("EN")}>English</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLanguage("ES")}>Español</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background"></span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full ring-1 ring-white/10 p-0 overflow-hidden transition-all hover:ring-primary/50">
              <Avatar className="h-full w-full">
                <AvatarImage src={`https://picsum.photos/seed/${user?.uid || 'user'}/100/100`} />
                <AvatarFallback className="bg-primary/20 text-primary">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel className="flex flex-col">
              <span>{t.nav.profile}</span>
              <span className="text-xs font-normal text-muted-foreground truncate">{user?.email || 'Guest'}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer gap-2" asChild>
              <Link href="/connect"><UserIcon className="w-4 h-4" /> Profil</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive gap-2" onClick={handleSignOut}>
              <LogOut className="w-4 h-4" /> {t.nav.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
