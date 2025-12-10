import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Trophy,
  Zap,
  Flame,
  Star,
  Medal,
  Crown,
  TrendingUp,
  ChevronUp,
  ChevronDown,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { User } from "@shared/schema";

const mockLeaderboard: (User & { rank: number; change: number })[] = [
  { id: "1", username: "codewizard", email: "", password: "", name: "Sarah Chen", avatarUrl: null, bio: null, role: "user", xpTotal: 48750, level: 25, streakCount: 120, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 1, change: 0 },
  { id: "2", username: "devmaster", email: "", password: "", name: "Alex Johnson", avatarUrl: null, bio: null, role: "user", xpTotal: 42300, level: 23, streakCount: 89, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 2, change: 1 },
  { id: "3", username: "techpro", email: "", password: "", name: "Mike Williams", avatarUrl: null, bio: null, role: "mentor", xpTotal: 39850, level: 22, streakCount: 156, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 3, change: -1 },
  { id: "4", username: "codeninja", email: "", password: "", name: "Emma Davis", avatarUrl: null, bio: null, role: "user", xpTotal: 35420, level: 20, streakCount: 67, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 4, change: 2 },
  { id: "5", username: "hackstar", email: "", password: "", name: "David Lee", avatarUrl: null, bio: null, role: "user", xpTotal: 31890, level: 19, streakCount: 45, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 5, change: 0 },
  { id: "6", username: "byteboss", email: "", password: "", name: "Lisa Wang", avatarUrl: null, bio: null, role: "user", xpTotal: 28750, level: 18, streakCount: 78, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 6, change: -2 },
  { id: "7", username: "devhero", email: "", password: "", name: "James Brown", avatarUrl: null, bio: null, role: "user", xpTotal: 25600, level: 17, streakCount: 34, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 7, change: 1 },
  { id: "8", username: "codeking", email: "", password: "", name: "Anna Miller", avatarUrl: null, bio: null, role: "user", xpTotal: 22400, level: 16, streakCount: 56, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 8, change: 0 },
  { id: "9", username: "pixelpusher", email: "", password: "", name: "Tom Garcia", avatarUrl: null, bio: null, role: "user", xpTotal: 19800, level: 15, streakCount: 23, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 9, change: 3 },
  { id: "10", username: "stackmaster", email: "", password: "", name: "Sophie Taylor", avatarUrl: null, bio: null, role: "user", xpTotal: 17500, level: 14, streakCount: 41, interests: [], skills: [], lastActiveAt: null, createdAt: new Date(), rank: 10, change: -1 },
];

function PodiumCard({ user, position }: { user: typeof mockLeaderboard[0]; position: 1 | 2 | 3 }) {
  const heights = { 1: "h-40", 2: "h-32", 3: "h-28" };
  const colors = { 1: "from-yellow-400/20 to-yellow-600/20", 2: "from-gray-300/20 to-gray-500/20", 3: "from-amber-600/20 to-amber-800/20" };
  const borders = { 1: "border-yellow-500/50", 2: "border-gray-400/50", 3: "border-amber-700/50" };
  const icons = { 1: Crown, 2: Medal, 3: Medal };
  const Icon = icons[position];

  return (
    <div className={`flex flex-col items-center ${position === 1 ? "order-2" : position === 2 ? "order-1" : "order-3"}`}>
      <div className="relative mb-3">
        <Avatar className={`h-16 w-16 md:h-20 md:w-20 ring-4 ${borders[position]}`}>
          <AvatarImage src={user.avatarUrl || undefined} />
          <AvatarFallback className="bg-neon-purple/20 text-neon-purple text-xl font-bold">
            {user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br ${colors[position]} flex items-center justify-center ring-2 ${borders[position]}`}>
          <span className="font-display font-bold text-sm">{position}</span>
        </div>
      </div>
      <p className="font-semibold text-center truncate max-w-[120px]">{user.name}</p>
      <p className="text-xs text-muted-foreground">@{user.username}</p>
      <Badge variant="secondary" className="mt-2 bg-xp/10 text-xp border-xp/30">
        <Zap className="h-3 w-3 mr-1" />
        {user.xpTotal.toLocaleString()}
      </Badge>
      <div className={`w-24 md:w-28 ${heights[position]} mt-4 bg-gradient-to-t ${colors[position]} rounded-t-lg border ${borders[position]} border-b-0 flex items-end justify-center pb-4`}>
        <Icon className={`h-8 w-8 ${position === 1 ? "text-yellow-500" : position === 2 ? "text-gray-400" : "text-amber-700"}`} />
      </div>
    </div>
  );
}

function RankChangeIndicator({ change }: { change: number }) {
  if (change === 0) return <Minus className="h-4 w-4 text-muted-foreground" />;
  if (change > 0) return (
    <span className="flex items-center text-neon-green text-xs font-medium">
      <ChevronUp className="h-4 w-4" />
      {change}
    </span>
  );
  return (
    <span className="flex items-center text-destructive text-xs font-medium">
      <ChevronDown className="h-4 w-4" />
      {Math.abs(change)}
    </span>
  );
}

function LeaderboardRow({ user, highlight }: { user: typeof mockLeaderboard[0]; highlight?: boolean }) {
  return (
    <div
      className={`flex items-center gap-4 p-4 transition-all hover-elevate ${
        highlight ? "bg-neon-blue/5 border-l-2 border-neon-blue" : ""
      }`}
      data-testid={`leaderboard-row-${user.rank}`}
    >
      <div className="w-12 text-center">
        <span className="font-display text-lg font-bold text-muted-foreground">
          {user.rank}
        </span>
      </div>
      <div className="w-8">
        <RankChangeIndicator change={user.change} />
      </div>
      <Link href={`/profile/${user.username}`}>
        <div className="flex items-center gap-3 cursor-pointer">
          <Avatar className="h-10 w-10 ring-2 ring-border">
            <AvatarImage src={user.avatarUrl || undefined} />
            <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{user.name}</span>
              {user.role === "mentor" && (
                <Badge variant="secondary" className="text-xs bg-neon-purple/10 text-neon-purple">
                  Mentor
                </Badge>
              )}
            </div>
            <span className="text-sm text-muted-foreground">@{user.username}</span>
          </div>
        </div>
      </Link>
      <div className="ml-auto flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <p className="font-semibold flex items-center gap-1 text-xp">
            <Zap className="h-4 w-4" />
            {user.xpTotal.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">XP</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="font-semibold">{user.level}</p>
          <p className="text-xs text-muted-foreground">Level</p>
        </div>
        <div className="text-right hidden lg:block">
          <p className="font-semibold flex items-center gap-1 text-neon-pink">
            <Flame className="h-4 w-4" />
            {user.streakCount}
          </p>
          <p className="text-xs text-muted-foreground">Streak</p>
        </div>
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  const [sortBy, setSortBy] = useState<"xp" | "level" | "streak" | "rating">("xp");
  const leaderboard = mockLeaderboard;

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Leaderboard</span>
          </h1>
          <p className="text-muted-foreground">
            See how you rank against other developers
          </p>
        </div>
        <Badge variant="secondary" className="px-4 py-2">
          <TrendingUp className="h-4 w-4 mr-2" />
          Updated live
        </Badge>
      </div>

      <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as any)} className="mb-8">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="xp" data-testid="tab-xp">
            <Zap className="h-4 w-4 mr-1" />
            XP
          </TabsTrigger>
          <TabsTrigger value="level" data-testid="tab-level">
            <Trophy className="h-4 w-4 mr-1" />
            Level
          </TabsTrigger>
          <TabsTrigger value="streak" data-testid="tab-streak">
            <Flame className="h-4 w-4 mr-1" />
            Streak
          </TabsTrigger>
          <TabsTrigger value="rating" data-testid="tab-rating">
            <Star className="h-4 w-4 mr-1" />
            Rating
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="bg-card/80 backdrop-blur-sm border-border mb-8 overflow-hidden">
        <CardContent className="pt-8 pb-0">
          <div className="flex items-end justify-center gap-4 md:gap-8">
            {top3[1] && <PodiumCard user={top3[1]} position={2} />}
            {top3[0] && <PodiumCard user={top3[0]} position={1} />}
            {top3[2] && <PodiumCard user={top3[2]} position={3} />}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/80 backdrop-blur-sm border-border">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {rest.map((user) => (
              <LeaderboardRow key={user.id} user={user} />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
        <Card className="bg-card/80 backdrop-blur-sm border-border inline-block">
          <CardContent className="p-6 flex items-center gap-6">
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Your Rank</p>
              <p className="font-display text-3xl font-bold">#142</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Total XP</p>
              <p className="font-display text-3xl font-bold text-xp">15,420</p>
            </div>
            <Button className="gradient-neon text-white" data-testid="button-climb-ranks">
              Climb the Ranks
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
