import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  MessageCircle,
  Search,
  Plus,
  Eye,
  MessageSquare,
  Pin,
  Clock,
  ChevronRight,
  TrendingUp,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DiscussionThread, User } from "@shared/schema";

const topics = ["General", "React", "Node.js", "TypeScript", "Career", "Projects", "Help"];

const mockThreads: (DiscussionThread & { author: Partial<User> })[] = [
  {
    id: "1",
    authorId: "1",
    title: "Best practices for React state management in 2024?",
    content: "I've been using Redux but wondering if there are better alternatives now...",
    topic: "React",
    repliesCount: 24,
    viewsCount: 342,
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    author: { name: "Alex Chen", username: "alexdev", level: 15 },
  },
  {
    id: "2",
    authorId: "2",
    title: "How to prepare for technical interviews?",
    content: "Looking for tips from people who've successfully landed their dream jobs...",
    topic: "Career",
    repliesCount: 56,
    viewsCount: 892,
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    author: { name: "Sarah Miller", username: "sarahcodes", level: 12 },
  },
  {
    id: "3",
    authorId: "3",
    title: "Building a real-time chat app with Socket.IO",
    content: "Sharing my experience building a chat application...",
    topic: "Projects",
    repliesCount: 18,
    viewsCount: 234,
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    author: { name: "Mike Johnson", username: "mikej", level: 10 },
  },
  {
    id: "4",
    authorId: "4",
    title: "TypeScript generics explained with examples",
    content: "Let me break down generics in a simple way...",
    topic: "TypeScript",
    repliesCount: 31,
    viewsCount: 567,
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
    author: { name: "Emma Wilson", username: "emmaw", level: 8 },
  },
  {
    id: "5",
    authorId: "5",
    title: "Need help with async/await in Node.js",
    content: "I'm confused about error handling with async functions...",
    topic: "Help",
    repliesCount: 12,
    viewsCount: 156,
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96),
    author: { name: "David Lee", username: "davidl", level: 5 },
  },
];

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function ThreadCard({ thread }: { thread: typeof mockThreads[0] }) {
  return (
    <Link href={`/discussions/${thread.id}`}>
      <Card
        className={`bg-card/80 backdrop-blur-sm border-border hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
          thread.isPinned ? "border-l-2 border-l-neon-blue" : ""
        }`}
        data-testid={`thread-${thread.id}`}
      >
        <CardContent className="p-4">
          <div className="flex gap-4">
            <Avatar className="h-10 w-10 flex-shrink-0">
              <AvatarFallback className="bg-neon-purple/20 text-neon-purple">
                {thread.author.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                {thread.isPinned && (
                  <Badge variant="secondary" className="text-xs bg-neon-blue/10 text-neon-blue border-neon-blue/30">
                    <Pin className="h-3 w-3 mr-1" />
                    Pinned
                  </Badge>
                )}
                <Badge variant="secondary" className="text-xs">
                  {thread.topic}
                </Badge>
              </div>
              <h3 className="font-semibold text-foreground line-clamp-1 mb-1">
                {thread.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                {thread.content}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="font-medium text-foreground">{thread.author.name}</span>
                  <span>·</span>
                  <span>Lvl {thread.author.level}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTimeAgo(new Date(thread.createdAt!))}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  {thread.repliesCount}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {thread.viewsCount}
                </span>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 self-center" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function DiscussionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const threads = mockThreads;

  const filteredThreads = threads.filter((thread) => {
    const matchesSearch =
      thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopic === "All" || thread.topic === selectedTopic;
    return matchesSearch && matchesTopic;
  });

  const pinnedThreads = filteredThreads.filter((t) => t.isPinned);
  const regularThreads = filteredThreads.filter((t) => !t.isPinned);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Discussions</span>
          </h1>
          <p className="text-muted-foreground">
            Join the conversation with fellow developers
          </p>
        </div>
        <Button className="gradient-neon text-white" data-testid="button-new-thread">
          <Plus className="h-4 w-4 mr-2" />
          New Discussion
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 space-y-6 flex-shrink-0">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardHeader className="pb-3">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Topics
              </h3>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedTopic("All")}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                    selectedTopic === "All"
                      ? "bg-neon-blue/10 text-neon-blue font-medium"
                      : "hover-elevate text-muted-foreground"
                  }`}
                  data-testid="filter-all"
                >
                  All Topics
                </button>
                {topics.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setSelectedTopic(topic)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                      selectedTopic === topic
                        ? "bg-neon-blue/10 text-neon-blue font-medium"
                        : "hover-elevate text-muted-foreground"
                    }`}
                    data-testid={`filter-${topic.toLowerCase()}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardHeader className="pb-3">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-neon-green" />
                Trending
              </h3>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {threads.slice(0, 3).map((thread, i) => (
                  <Link key={thread.id} href={`/discussions/${thread.id}`}>
                    <div className="flex items-start gap-2 hover-elevate px-2 py-1.5 rounded-md -mx-2 cursor-pointer">
                      <span className="text-sm font-medium text-muted-foreground w-5">
                        {i + 1}
                      </span>
                      <p className="text-sm line-clamp-2">{thread.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search discussions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card/50"
                data-testid="input-search"
              />
            </div>
            <Select defaultValue="recent">
              <SelectTrigger className="w-full sm:w-40" data-testid="select-sort">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="replies">Most Replies</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredThreads.length === 0 ? (
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="py-16 text-center">
                <MessageCircle className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold mb-2">No discussions found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or start a new discussion
                </p>
                <Button className="gradient-neon text-white" data-testid="button-start-discussion">
                  Start a Discussion
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pinnedThreads.length > 0 && (
                <div className="space-y-3">
                  {pinnedThreads.map((thread) => (
                    <ThreadCard key={thread.id} thread={thread} />
                  ))}
                </div>
              )}
              {regularThreads.length > 0 && (
                <div className="space-y-3">
                  {regularThreads.map((thread) => (
                    <ThreadCard key={thread.id} thread={thread} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
