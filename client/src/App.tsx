import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider, useAuth } from "@/lib/auth";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";

import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import ChallengesPage from "@/pages/challenges";
import CommunityPage from "@/pages/community";
import ProfilePage from "@/pages/profile";
import LeaderboardPage from "@/pages/leaderboard";
import JobsPage from "@/pages/jobs";
import InternshipsPage from "@/pages/internships";
import MessagesPage from "@/pages/messages";
import DiscussionsPage from "@/pages/discussions";
import EventsPage from "@/pages/events";
import { LoginPage, RegisterPage } from "@/pages/auth";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/challenges" component={ChallengesPage} />
      <Route path="/community" component={CommunityPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/leaderboard" component={LeaderboardPage} />
      <Route path="/jobs" component={JobsPage} />
      <Route path="/internships" component={InternshipsPage} />
      <Route path="/messages" component={MessagesPage} />
      <Route path="/discussions" component={DiscussionsPage} />
      <Route path="/events" component={EventsPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { user, logout } = useAuth();

  const userForHeader = user ? {
    name: user.name,
    username: user.username,
    avatarUrl: user.avatarUrl || undefined,
    xpTotal: user.xpTotal,
    level: user.level,
  } : null;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onMenuClick={() => setMobileNavOpen(true)} 
        onLogout={logout}
        user={userForHeader}
      />
      <MobileNav 
        isOpen={mobileNavOpen} 
        onClose={() => setMobileNavOpen(false)}
        onLogout={logout}
        user={userForHeader}
      />
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <AppLayout>
              <Router />
            </AppLayout>
          </AuthProvider>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
