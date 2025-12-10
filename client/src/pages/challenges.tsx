import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, Zap, Clock, Trophy, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Challenge } from "@shared/schema";

const categories = ["All", "Frontend", "Backend", "Fullstack", "DevOps", "Mobile", "AI/ML"];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced", "Expert"];

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const variants: Record<string, string> = {
    beginner: "difficulty-beginner",
    intermediate: "difficulty-intermediate",
    advanced: "difficulty-advanced",
    expert: "difficulty-expert",
  };

  return (
    <Badge className={`${variants[difficulty.toLowerCase()] || ""} text-xs`}>
      {difficulty}
    </Badge>
  );
}

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <Link href={`/challenges/${challenge.id}`}>
      <Card
        className="h-full bg-card/80 backdrop-blur-sm border-border hover:-translate-y-1 hover:border-neon-blue/30 transition-all duration-300 cursor-pointer group"
        data-testid={`card-challenge-${challenge.id}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <DifficultyBadge difficulty={challenge.difficulty} />
              <h3 className="font-display text-lg font-semibold mt-2 group-hover:text-neon-blue transition-colors line-clamp-2">
                {challenge.title}
              </h3>
            </div>
            {challenge.thumbnailUrl && (
              <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                <div className="w-full h-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-neon-blue/50" />
                </div>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="py-0">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {challenge.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(challenge.tags as string[] || []).slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {(challenge.tags as string[] || []).length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{(challenge.tags as string[]).length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="pt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1 text-xp font-medium">
              <Zap className="h-4 w-4" />
              {challenge.xpReward} XP
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {challenge.category}
            </span>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-neon-blue group-hover:translate-x-1 transition-all" />
        </CardFooter>
      </Card>
    </Link>
  );
}

function ChallengeCardSkeleton() {
  return (
    <Card className="h-full bg-card/80">
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-20 mb-2" />
        <Skeleton className="h-6 w-3/4" />
      </CardHeader>
      <CardContent className="py-0">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-3" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
      </CardContent>
      <CardFooter className="pt-4">
        <Skeleton className="h-4 w-24" />
      </CardFooter>
    </Card>
  );
}

export default function ChallengesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const { data: challenges, isLoading } = useQuery<Challenge[]>({
    queryKey: ["/api/challenges"],
  });

  const filteredChallenges = challenges?.filter((challenge) => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || challenge.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || 
      challenge.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    return matchesSearch && matchesCategory && matchesDifficulty;
  }) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Challenges</span>
          </h1>
          <p className="text-muted-foreground">
            Complete challenges to earn XP and level up your skills
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="px-3 py-1.5">
            <Trophy className="h-4 w-4 mr-1" />
            {challenges?.length || 0} Challenges
          </Badge>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search challenges..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50"
            data-testid="input-search-challenges"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-40" data-testid="select-category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
          <SelectTrigger className="w-full md:w-40" data-testid="select-difficulty">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            {difficulties.map((diff) => (
              <SelectItem key={diff} value={diff}>
                {diff}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
          <TabsTrigger value="featured" data-testid="tab-featured">
            <Star className="h-4 w-4 mr-1" />
            Featured
          </TabsTrigger>
          <TabsTrigger value="new" data-testid="tab-new">New</TabsTrigger>
          <TabsTrigger value="popular" data-testid="tab-popular">Popular</TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <ChallengeCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredChallenges.length === 0 ? (
        <div className="text-center py-16">
          <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-display text-xl font-semibold mb-2">No challenges found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery || selectedCategory !== "All" || selectedDifficulty !== "All"
              ? "Try adjusting your filters"
              : "Check back soon for new challenges!"}
          </p>
          {(searchQuery || selectedCategory !== "All" || selectedDifficulty !== "All") && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedDifficulty("All");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      )}
    </div>
  );
}
