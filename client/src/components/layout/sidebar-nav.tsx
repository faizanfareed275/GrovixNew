import { Link, useLocation } from "wouter";
import {
  Home,
  Trophy,
  GraduationCap,
  Users,
  MessageCircle,
  Calendar,
  Briefcase,
  BarChart3,
  Settings,
  Shield,
  Zap,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface SidebarNavProps {
  isOpen: boolean;
  onClose: () => void;
  userRole?: "user" | "mentor" | "recruiter" | "admin";
}

const mainNavItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Trophy, label: "Challenges", href: "/challenges", badge: "New" },
  { icon: GraduationCap, label: "Internships", href: "/internships" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: MessageCircle, label: "Discussions", href: "/discussions" },
  { icon: Calendar, label: "Events", href: "/events" },
  { icon: Briefcase, label: "Jobs", href: "/jobs" },
  { icon: BarChart3, label: "Leaderboard", href: "/leaderboard" },
];

const userNavItems = [
  { icon: Settings, label: "Settings", href: "/settings" },
];

const adminNavItems = [
  { icon: Shield, label: "Admin Panel", href: "/admin" },
];

export function SidebarNav({ isOpen, onClose, userRole }: SidebarNavProps) {
  const [location] = useLocation();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Zap className="h-7 w-7 text-neon-blue" />
            <span className="font-display text-lg font-bold">
              <span className="text-neon-blue">SKILL</span>
              <span className="text-sidebar-foreground">FORGE</span>
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-sidebar">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="h-[calc(100%-65px)]">
          <div className="p-4 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 mb-2">
                Main Menu
              </p>
              {mainNavItems.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <Link key={item.href} href={item.href} onClick={onClose}>
                    <button
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? "bg-neon-blue/15 text-neon-blue neon-border"
                          : "text-sidebar-foreground hover-elevate"
                      }`}
                      data-testid={`sidebar-${item.label.toLowerCase()}`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                      {item.badge && (
                        <Badge
                          variant="secondary"
                          className="ml-auto text-xs bg-neon-purple/20 text-neon-purple border-neon-purple/30"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </button>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 mb-2">
                Account
              </p>
              {userNavItems.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <Link key={item.href} href={item.href} onClick={onClose}>
                    <button
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover-elevate"
                      }`}
                      data-testid={`sidebar-${item.label.toLowerCase()}`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </Link>
                );
              })}
            </div>

            {(userRole === "admin" || userRole === "mentor") && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3 mb-2">
                  Administration
                </p>
                {adminNavItems.map((item) => {
                  const isActive = location === item.href;
                  const Icon = item.icon;

                  return (
                    <Link key={item.href} href={item.href} onClick={onClose}>
                      <button
                        className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all ${
                          isActive
                            ? "bg-neon-pink/15 text-neon-pink"
                            : "text-sidebar-foreground hover-elevate"
                        }`}
                        data-testid={`sidebar-${item.label.toLowerCase().replace(" ", "-")}`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
