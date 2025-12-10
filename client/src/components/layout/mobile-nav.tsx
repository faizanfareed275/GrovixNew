import { Link, useLocation } from "wouter";
import { Home, Trophy, Users, Briefcase, User, X, Zap, MessageSquare, Calendar, GraduationCap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MobileNavProps {
  isOpen?: boolean;
  onClose?: () => void;
  onLogout?: () => void;
  user?: {
    name: string;
    username: string;
    avatarUrl?: string;
    xpTotal: number;
    level: number;
  } | null;
}

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Trophy, label: "Challenges", href: "/challenges" },
  { icon: GraduationCap, label: "Internships", href: "/internships" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: MessageSquare, label: "Discussions", href: "/discussions" },
  { icon: Calendar, label: "Events", href: "/events" },
  { icon: Briefcase, label: "Jobs", href: "/jobs" },
  { icon: Award, label: "Leaderboard", href: "/leaderboard" },
];

const bottomNavItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Trophy, label: "Challenges", href: "/challenges" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: Briefcase, label: "Jobs", href: "/jobs" },
  { icon: User, label: "Profile", href: "/profile" },
];

export function MobileNav({ isOpen, onClose, onLogout, user }: MobileNavProps) {
  const [location] = useLocation();

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
        <SheetContent side="left" className="w-80 p-0 bg-sidebar border-r border-sidebar-border">
          <SheetHeader className="p-4 border-b border-sidebar-border">
            <SheetTitle className="flex items-center gap-2">
              <Zap className="h-6 w-6 text-neon-blue" />
              <span className="font-display text-lg font-bold">
                <span className="text-neon-blue">SKILL</span>
                <span className="text-sidebar-foreground">FORGE</span>
              </span>
            </SheetTitle>
          </SheetHeader>
          
          <ScrollArea className="flex-1 h-[calc(100vh-8rem)]">
            {user && (
              <div className="p-4 border-b border-sidebar-border">
                <Link href="/profile" onClick={onClose}>
                  <div className="flex items-center gap-3 p-3 rounded-lg hover-elevate cursor-pointer">
                    <Avatar className="h-10 w-10 ring-2 ring-neon-blue/30">
                      <AvatarImage src={user.avatarUrl} />
                      <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
                        {user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-sidebar-foreground">{user.name}</p>
                      <p className="text-sm text-muted-foreground">@{user.username}</p>
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-2 mt-3">
                  <Badge variant="secondary" className="bg-xp/10 text-xp border-xp/30">
                    <Zap className="h-3 w-3 mr-1" />
                    {user.xpTotal.toLocaleString()} XP
                  </Badge>
                  <Badge variant="secondary">Level {user.level}</Badge>
                </div>
              </div>
            )}

            <nav className="p-2">
              {navItems.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <Link key={item.href} href={item.href} onClick={onClose}>
                    <button
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                        isActive
                          ? "bg-neon-blue/10 text-neon-blue"
                          : "text-sidebar-foreground hover-elevate"
                      }`}
                      data-testid={`mobile-menu-${item.label.toLowerCase()}`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </Link>
                );
              })}
            </nav>

            {user ? (
              <div className="p-4 border-t border-sidebar-border">
                <Button 
                  variant="outline" 
                  className="w-full text-destructive border-destructive/30 hover:bg-destructive/10" 
                  onClick={() => { onLogout?.(); onClose?.(); }}
                  data-testid="mobile-logout"
                >
                  Log out
                </Button>
              </div>
            ) : (
              <div className="p-4 border-t border-sidebar-border">
                <Link href="/login" onClick={onClose}>
                  <Button variant="outline" className="w-full mb-2" data-testid="mobile-login">
                    Log in
                  </Button>
                </Link>
                <Link href="/register" onClick={onClose}>
                  <Button className="w-full gradient-neon text-white" data-testid="mobile-signup">
                    Sign up
                  </Button>
                </Link>
              </div>
            )}
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-border bg-background/95 backdrop-blur-xl pb-safe">
        <div className="flex items-center justify-around h-16">
          {bottomNavItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;

            return (
              <Link key={item.href} href={item.href}>
                <button
                  className={`flex flex-col items-center justify-center gap-1 w-16 h-full transition-all ${
                    isActive ? "text-neon-blue" : "text-muted-foreground"
                  }`}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  <div className="relative">
                    <Icon className={`h-5 w-5 ${isActive ? "drop-shadow-[0_0_8px_hsl(var(--neon-blue))]" : ""}`} />
                    {isActive && (
                      <div className="absolute -inset-2 bg-neon-blue/20 rounded-full blur-md -z-10" />
                    )}
                  </div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
