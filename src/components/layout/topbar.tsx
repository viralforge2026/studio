
"use client";

import { Bell, Search, Menu, Zap } from "lucide-react";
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
import { navItems } from "./sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function Topbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close mobile menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
          placeholder="Search trends, scripts..." 
        />
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background"></span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full ring-1 ring-white/10 p-0 overflow-hidden transition-all hover:ring-primary/50">
              <Avatar className="h-full w-full">
                <AvatarImage src="https://picsum.photos/seed/viralforge-avatar/100/100" />
                <AvatarFallback className="bg-primary/20 text-primary">VF</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">Profile</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Billing</DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
