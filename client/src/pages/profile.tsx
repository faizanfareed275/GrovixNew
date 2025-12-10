import { Link } from "wouter";
import {
  Zap,
  Trophy,
  Flame,
  Star,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Settings,
  Edit,
  Camera,
  Award,
  Target,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth";

const achievements = [
  { id: 1, name: "First Challenge", icon: Trophy, color: "neon-blue", unlocked: true },
  { id: 2, name: "Week Streak", icon: Flame, color: "neon-pink", unlocked: true },
  { id: 3, name: "Top 100", icon: Star, color: "neon-purple", unlocked: true },
  { id: 4, name: "Mentor", icon: Award, color: "neon-green", unlocked: false },
  { id: 5, name: "10 Challenges", icon: Target, color: "neon-blue", unlocked: true },
  { id: 6, name: "Rising Star", icon: TrendingUp, color: "neon-purple", unlocked: false },
];

const recentActivity = [
  { type: "challenge", title: "Completed React State Management Challenge", xp: 250, time: "2 hours ago" },
  { type: "streak", title: "45 day streak maintained", xp: 100, time: "1 day ago" },
  { type: "level", title: "Leveled up to Level 12", xp: 0, time: "2 days ago" },
  { type: "challenge", title: "Completed API Design Challenge", xp: 300, time: "3 days ago" },
];

function calculateXpForNextLevel(currentLevel: number): number {
  return Math.floor(1000 * Math.pow(currentLevel, 1.4));
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  color,
  subtitle,
}: { 
  icon: any; 
  label: string; 
  value: string | number;
  color: string;
  subtitle?: string;
}) {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border">
      <CardContent className="p-4 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-lg bg-${color}/10 flex items-center justify-center`}>
          <Icon className={`h-6 w-6 text-${color}`} />
        </div>
        <div>
          <p className="text-2xl font-display font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-card/80 backdrop-blur-sm border-border mb-8">
          <CardContent className="p-8">
            <div className="flex items-center gap-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-display font-bold mb-4">Please Log In</h2>
            <p className="text-muted-foreground mb-6">You need to be logged in to view your profile.</p>
            <Link href="/login">
              <Button className="gradient-neon text-white" data-testid="link-login">
                Go to Login
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const xpForNextLevel = calculateXpForNextLevel(user.level);
  const currentLevelXp = calculateXpForNextLevel(user.level - 1);
  const progressToNextLevel = ((user.xpTotal - currentLevelXp) / (xpForNextLevel - currentLevelXp)) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="bg-card/80 backdrop-blur-sm border-border mb-8 overflow-hidden">
        <div className="h-32 md:h-48 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-pink/20 relative">
          <div className="absolute inset-0 cyber-grid opacity-50" />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm"
            data-testid="button-edit-banner"
          >
            <Camera className="h-4 w-4" />
          </Button>
        </div>
        
        <CardContent className="relative px-6 pb-6">
          <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 md:-mt-20">
            <div className="relative">
              <Avatar className="h-28 w-28 md:h-36 md:w-36 ring-4 ring-background">
                <AvatarImage src={user.avatarUrl || undefined} />
                <AvatarFallback className="bg-neon-purple/20 text-neon-purple text-3xl font-bold">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <Button
                variant="ghost"
                size="icon"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-background border border-border"
                data-testid="button-edit-avatar"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl md:text-3xl font-bold" data-testid="text-profile-name">
                    {user.name}
                  </h1>
                  <p className="text-muted-foreground">@{user.username}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" data-testid="button-edit-profile">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="ghost" size="icon" data-testid="button-settings">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {user.bio && (
            <p className="mt-4 text-muted-foreground max-w-2xl" data-testid="text-bio">
              {user.bio}
            </p>
          )}

          <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Joined {new Date(user.createdAt!).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              Remote
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {(user.skills as string[] || []).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Zap} label="Total XP" value={user.xpTotal.toLocaleString()} color="neon-green" />
        <StatCard icon={Trophy} label="Level" value={user.level} color="neon-blue" subtitle={`${Math.round(progressToNextLevel)}% to next level`} />
        <StatCard icon={Flame} label="Day Streak" value={user.streakCount} color="neon-pink" />
        <StatCard icon={Star} label="Rating" value="4.8" color="neon-purple" subtitle="Based on 24 reviews" />
      </div>

      <div className="mb-8">
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-display font-semibold">Level {user.level}</p>
                <p className="text-sm text-muted-foreground">
                  {(xpForNextLevel - user.xpTotal).toLocaleString()} XP to Level {user.level + 1}
                </p>
              </div>
              <Badge variant="secondary" className="bg-neon-blue/10 text-neon-blue border-neon-blue/30">
                <Zap className="h-3 w-3 mr-1" />
                {user.xpTotal.toLocaleString()} / {xpForNextLevel.toLocaleString()}
              </Badge>
            </div>
            <Progress value={progressToNextLevel} className="h-3 bg-muted" />
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-neon-purple" />
          Achievements
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border text-center transition-all ${
                  achievement.unlocked
                    ? `bg-${achievement.color}/10 border-${achievement.color}/30`
                    : "bg-muted/30 border-muted opacity-50"
                }`}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2 ${
                  achievement.unlocked ? `bg-${achievement.color}/20` : "bg-muted"
                }`}>
                  <Icon className={`h-6 w-6 ${achievement.unlocked ? `text-${achievement.color}` : "text-muted-foreground"}`} />
                </div>
                <p className="text-xs font-medium truncate">{achievement.name}</p>
              </div>
            );
          })}
        </div>
      </div>

      <Tabs defaultValue="activity" className="mb-8">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="activity" data-testid="tab-activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="challenges" data-testid="tab-challenges">Challenges</TabsTrigger>
          <TabsTrigger value="internships" data-testid="tab-internships">Internships</TabsTrigger>
          <TabsTrigger value="posts" data-testid="tab-posts">Posts</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="p-4 flex items-center gap-4 hover-elevate">
                    <div className="w-10 h-10 rounded-full bg-neon-blue/10 flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-neon-blue" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                    {activity.xp > 0 && (
                      <Badge variant="secondary" className="bg-xp/10 text-xp border-xp/30">
                        +{activity.xp} XP
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="challenges" className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="py-16 text-center">
              <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No challenges completed yet</h3>
              <p className="text-muted-foreground mb-6">Start completing challenges to see them here!</p>
              <Button className="gradient-neon text-white" data-testid="button-browse-challenges">
                Browse Challenges
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="internships" className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="py-16 text-center">
              <Award className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No internships yet</h3>
              <p className="text-muted-foreground mb-6">Enroll in an internship to start gaining experience!</p>
              <Button className="gradient-neon text-white" data-testid="button-browse-internships">
                Browse Internships
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="posts" className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="py-16 text-center">
              <Edit className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-6">Share your journey with the community!</p>
              <Button className="gradient-neon text-white" data-testid="button-create-post">
                Create Post
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
