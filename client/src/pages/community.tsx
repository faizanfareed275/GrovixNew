import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Image as ImageIcon,
  Send,
  TrendingUp,
  Users,
  Calendar,
  Plus,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { CommunityPost, User } from "@shared/schema";

interface PostWithAuthor extends CommunityPost {
  author: User;
}

const suggestedUsers = [
  { id: "1", name: "Alex Chen", username: "alexdev", level: 15, xp: 23450 },
  { id: "2", name: "Sarah Miller", username: "sarahcodes", level: 12, xp: 18900 },
  { id: "3", name: "Mike Johnson", username: "mikej", level: 10, xp: 14500 },
  { id: "4", name: "Emma Wilson", username: "emmaw", level: 8, xp: 11200 },
];

const trendingTopics = [
  { tag: "reactjs", posts: 1234 },
  { tag: "typescript", posts: 987 },
  { tag: "nodejs", posts: 856 },
  { tag: "webdev", posts: 743 },
  { tag: "career", posts: 621 },
];

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function PostCard({ post, author }: { post: CommunityPost; author?: Partial<User> }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  const displayAuthor = author || { name: "User", username: "user", level: 1 };

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border" data-testid={`post-${post.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 ring-2 ring-neon-purple/30">
              <AvatarImage src={displayAuthor.avatarUrl || undefined} />
              <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
                {displayAuthor.name?.charAt(0).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{displayAuthor.name}</span>
                <Badge variant="secondary" className="text-xs">
                  Lvl {displayAuthor.level}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>@{displayAuthor.username}</span>
                <span>·</span>
                <span>{formatTimeAgo(new Date(post.createdAt!))}</span>
              </div>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" data-testid={`button-post-menu-${post.id}`}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Copy link</DropdownMenuItem>
              <DropdownMenuItem>Report</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <p className="whitespace-pre-wrap mb-4">{post.content}</p>
        {(post.imageUrls as string[] || []).length > 0 && (
          <div
            className={`grid gap-2 mb-4 ${
              (post.imageUrls as string[]).length === 1
                ? "grid-cols-1"
                : (post.imageUrls as string[]).length === 2
                ? "grid-cols-2"
                : "grid-cols-2"
            }`}
          >
            {(post.imageUrls as string[]).slice(0, 4).map((url, i) => (
              <div
                key={i}
                className={`relative rounded-lg overflow-hidden bg-muted aspect-video ${
                  (post.imageUrls as string[]).length === 3 && i === 0 ? "col-span-2" : ""
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-muted-foreground/30" />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className={`gap-1.5 ${liked ? "text-neon-pink" : ""}`}
            onClick={handleLike}
            data-testid={`button-like-${post.id}`}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
            <span>{likesCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5" data-testid={`button-comment-${post.id}`}>
            <MessageCircle className="h-4 w-4" />
            <span>{post.commentsCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5" data-testid={`button-share-${post.id}`}>
            <Share2 className="h-4 w-4" />
            <span>{post.sharesCount}</span>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={saved ? "text-neon-blue" : ""}
          onClick={() => setSaved(!saved)}
          data-testid={`button-save-${post.id}`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
        </Button>
      </CardFooter>
    </Card>
  );
}

function PostSkeleton() {
  return (
    <Card className="bg-card/80">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4 mb-4" />
        <Skeleton className="h-40 w-full rounded-lg" />
      </CardContent>
      <CardFooter className="pt-3">
        <Skeleton className="h-8 w-32" />
      </CardFooter>
    </Card>
  );
}

function CreatePostCard() {
  const [content, setContent] = useState("");

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border mb-6" data-testid="card-create-post">
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-neon-blue/30">
            <AvatarFallback className="bg-neon-blue/20 text-neon-blue">U</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Share your progress, ask questions, or inspire others..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[80px] resize-none bg-muted/50 border-0"
              data-testid="textarea-post-content"
            />
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" data-testid="button-add-image">
                  <ImageIcon className="h-5 w-5 text-neon-blue" />
                </Button>
              </div>
              <Button
                className="gradient-neon text-white"
                disabled={!content.trim()}
                data-testid="button-publish-post"
              >
                <Send className="h-4 w-4 mr-2" />
                Post
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SuggestedUsersSection() {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border" data-testid="card-suggested-users">
      <CardHeader className="pb-3">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Users className="h-4 w-4 text-neon-purple" />
          Suggested Users
        </h3>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 ring-2 ring-neon-purple/20">
                  <AvatarFallback className="bg-neon-purple/20 text-neon-purple text-sm">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Zap className="h-3 w-3 text-xp" />
                    {user.xp.toLocaleString()} XP · Lvl {user.level}
                  </p>
                </div>
              </div>
              <Button size="sm" variant="outline" data-testid={`button-follow-${user.id}`}>
                Follow
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TrendingTopicsSection() {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border" data-testid="card-trending">
      <CardHeader className="pb-3">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-neon-green" />
          Trending Topics
        </h3>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {trendingTopics.map((topic, i) => (
            <div
              key={topic.tag}
              className="flex items-center justify-between hover-elevate px-2 py-1.5 rounded-md cursor-pointer -mx-2"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground w-5">
                  {i + 1}
                </span>
                <span className="font-medium">#{topic.tag}</span>
              </div>
              <span className="text-xs text-muted-foreground">{topic.posts} posts</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function CommunityPage() {
  const { data: posts, isLoading } = useQuery<CommunityPost[]>({
    queryKey: ["/api/community/posts"],
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 max-w-2xl mx-auto lg:mx-0">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-display text-3xl font-bold mb-1" data-testid="text-page-title">
                <span className="gradient-neon-text">Community</span>
              </h1>
              <p className="text-muted-foreground">Connect with fellow developers</p>
            </div>
          </div>

          <Tabs defaultValue="feed" className="mb-6">
            <TabsList className="bg-muted/50 w-full justify-start">
              <TabsTrigger value="feed" data-testid="tab-feed">
                For You
              </TabsTrigger>
              <TabsTrigger value="following" data-testid="tab-following">
                Following
              </TabsTrigger>
              <TabsTrigger value="discussions" data-testid="tab-discussions">
                <MessageCircle className="h-4 w-4 mr-1" />
                Discussions
              </TabsTrigger>
              <TabsTrigger value="events" data-testid="tab-events">
                <Calendar className="h-4 w-4 mr-1" />
                Events
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <CreatePostCard />

          <div className="space-y-6">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => <PostSkeleton key={i} />)
            ) : posts && posts.length > 0 ? (
              posts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <Card className="bg-card/80 backdrop-blur-sm border-border">
                <CardContent className="py-16 text-center">
                  <Users className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="font-display text-xl font-semibold mb-2">No posts yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Be the first to share something with the community!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <aside className="hidden lg:block w-80 space-y-6 flex-shrink-0">
          <SuggestedUsersSection />
          <TrendingTopicsSection />
          
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="p-4">
              <Link href="/guidelines">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground" data-testid="link-guidelines">
                  Community Guidelines
                </Button>
              </Link>
              <Link href="/terms">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground" data-testid="link-terms">
                  Terms of Service
                </Button>
              </Link>
              <Link href="/privacy">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground" data-testid="link-privacy">
                  Privacy Policy
                </Button>
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
