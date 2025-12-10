import { Link, useLocation } from "wouter";
import { Bell, MessageSquare, Menu, Zap, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface HeaderProps {
  onMenuClick?: () => void;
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
  { label: "Challenges", href: "/challenges" },
  { label: "Internships", href: "/internships" },
  { label: "Community", href: "/community" },
  { label: "Jobs", href: "/jobs" },
  { label: "Leaderboard", href: "/leaderboard" },
];

export function Header({ onMenuClick, onLogout, user }: HeaderProps) {
  const [location] = useLocation();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
            data-testid="button-mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="relative">
                <Zap className="h-8 w-8 text-neon-blue" />
                <div className="absolute inset-0 blur-md bg-neon-blue/30 rounded-full" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider hidden sm:block">
                <span className="gradient-neon-text">SKILL</span>
                <span className="text-foreground">FORGE</span>
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`font-medium ${
                  location === item.href
                    ? "text-neon-blue bg-neon-blue/10"
                    : "text-muted-foreground"
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {showSearch ? (
            <div className="relative animate-fade-in">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="w-48 pl-9 bg-muted/50"
                autoFocus
                onBlur={() => setShowSearch(false)}
                data-testid="input-search"
              />
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSearch(true)}
              data-testid="button-search"
            >
              <Search className="h-5 w-5" />
            </Button>
          )}

          <ThemeToggle />

          {user ? (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                data-testid="button-notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-neon-pink text-[10px] font-bold flex items-center justify-center text-white">
                  3
                </span>
              </Button>

              <Link href="/messages">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  data-testid="button-messages"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-neon-green text-[10px] font-bold flex items-center justify-center text-cyber">
                    2
                  </span>
                </Button>
              </Link>

              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border">
                <Zap className="h-4 w-4 text-xp" />
                <span className="text-sm font-medium text-xp" data-testid="text-xp">
                  {user.xpTotal.toLocaleString()} XP
                </span>
                <Badge variant="secondary" className="text-xs" data-testid="badge-level">
                  Lvl {user.level}
                </Badge>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 rounded-full ring-2 ring-neon-blue/30"
                    data-testid="button-user-menu"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">@{user.username}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href="/profile">
                    <DropdownMenuItem data-testid="menu-profile">Profile</DropdownMenuItem>
                  </Link>
                  <Link href="/settings">
                    <DropdownMenuItem data-testid="menu-settings">Settings</DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive cursor-pointer"
                    data-testid="menu-logout"
                    onClick={onLogout}
                  >
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" data-testid="button-login">
                  Log in
                </Button>
              </Link>
              <Link href="/register">
                <Button className="gradient-neon text-white" data-testid="button-signup">
                  Sign up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
