import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  GraduationCap,
  Clock,
  Zap,
  Award,
  CheckCircle2,
  Lock,
  ChevronRight,
  Star,
  Calendar,
  Users,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Internship } from "@shared/schema";

const mockInternships: Internship[] = [
  {
    id: "1",
    title: "Full Stack Web Development",
    description: "Learn to build complete web applications from scratch using modern technologies like React, Node.js, and PostgreSQL.",
    company: "SkillForge Academy",
    isPaid: false,
    price: 0,
    xpRequired: 0,
    levelRequired: 1,
    duration: 4,
    thumbnailUrl: null,
    skills: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Advanced Frontend Engineering",
    description: "Master advanced React patterns, state management, and build production-ready applications with best practices.",
    company: "TechMentor Pro",
    isPaid: true,
    price: 199,
    xpRequired: 5000,
    levelRequired: 5,
    duration: 3,
    thumbnailUrl: null,
    skills: ["React", "Redux", "Testing", "Performance"],
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "Backend Systems Design",
    description: "Deep dive into backend architecture, microservices, and scalable system design patterns.",
    company: "SystemsLab",
    isPaid: true,
    price: 299,
    xpRequired: 10000,
    levelRequired: 10,
    duration: 4,
    thumbnailUrl: null,
    skills: ["Node.js", "Microservices", "Docker", "AWS"],
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "DevOps & Cloud Engineering",
    description: "Learn CI/CD pipelines, containerization, and cloud infrastructure management.",
    company: "CloudMasters",
    isPaid: true,
    price: 399,
    xpRequired: 15000,
    levelRequired: 12,
    duration: 5,
    thumbnailUrl: null,
    skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
    isActive: true,
    createdAt: new Date(),
  },
];

const userXp = 8500;
const userLevel = 8;

function InternshipCard({ internship }: { internship: Internship }) {
  const isLocked = (internship.xpRequired || 0) > userXp || (internship.levelRequired || 1) > userLevel;
  const meetsXpRequirement = userXp >= (internship.xpRequired || 0);
  const meetsLevelRequirement = userLevel >= (internship.levelRequired || 1);

  return (
    <Card
      className={`bg-card/80 backdrop-blur-sm border-border transition-all duration-300 ${
        isLocked ? "opacity-75" : "hover:-translate-y-1 hover:border-neon-purple/30"
      }`}
      data-testid={`internship-card-${internship.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {internship.isPaid ? (
                <Badge className="bg-neon-purple/10 text-neon-purple border-neon-purple/30">
                  Premium
                </Badge>
              ) : (
                <Badge className="bg-neon-green/10 text-neon-green border-neon-green/30">
                  Free
                </Badge>
              )}
              {isLocked && (
                <Badge variant="secondary" className="text-muted-foreground">
                  <Lock className="h-3 w-3 mr-1" />
                  Locked
                </Badge>
              )}
            </div>
            <h3 className="font-display text-lg font-semibold line-clamp-2">
              {internship.title}
            </h3>
            <p className="text-sm text-muted-foreground">{internship.company}</p>
          </div>
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="h-8 w-8 text-neon-purple/50" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {internship.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(internship.skills as string[]).slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{internship.duration} months</span>
          </div>
          <div className={`flex items-center gap-2 ${meetsXpRequirement ? "text-neon-green" : "text-muted-foreground"}`}>
            <Zap className="h-4 w-4" />
            <span>{(internship.xpRequired || 0).toLocaleString()} XP required</span>
          </div>
        </div>

        {isLocked && (
          <div className="space-y-2 p-3 rounded-lg bg-muted/50 border border-border">
            <p className="text-xs font-medium text-muted-foreground">Requirements:</p>
            <div className="flex items-center gap-2 text-sm">
              {meetsXpRequirement ? (
                <CheckCircle2 className="h-4 w-4 text-neon-green" />
              ) : (
                <Lock className="h-4 w-4 text-muted-foreground" />
              )}
              <span className={meetsXpRequirement ? "text-neon-green" : ""}>
                {(internship.xpRequired || 0).toLocaleString()} XP
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              {meetsLevelRequirement ? (
                <CheckCircle2 className="h-4 w-4 text-neon-green" />
              ) : (
                <Lock className="h-4 w-4 text-muted-foreground" />
              )}
              <span className={meetsLevelRequirement ? "text-neon-green" : ""}>
                Level {internship.levelRequired}
              </span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-4 flex items-center justify-between gap-4">
        {internship.isPaid && internship.price ? (
          <span className="font-display text-lg font-bold">${internship.price}</span>
        ) : (
          <span className="text-sm text-neon-green font-medium">Free Access</span>
        )}
        <Link href={`/internships/${internship.id}`}>
          <Button
            size="sm"
            className={isLocked ? "" : "gradient-neon text-white"}
            variant={isLocked ? "outline" : "default"}
            disabled={isLocked}
            data-testid={`button-enroll-${internship.id}`}
          >
            {isLocked ? "Unlock" : "Enroll Now"}
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

function MyInternshipCard() {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-neon-green/30 neon-border-green">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Badge className="bg-neon-green/10 text-neon-green border-neon-green/30 mb-2">
              In Progress
            </Badge>
            <h3 className="font-display text-lg font-semibold">
              Full Stack Web Development
            </h3>
            <p className="text-sm text-muted-foreground">SkillForge Academy</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-bold text-neon-green">65%</p>
            <p className="text-xs text-muted-foreground">Complete</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <Progress value={65} className="h-2 mb-4" />
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">13 of 20 tasks completed</span>
          <span className="flex items-center gap-1 text-neon-green">
            <Award className="h-4 w-4" />
            Certificate at 80%
          </span>
        </div>
      </CardContent>
      <CardFooter className="pt-4">
        <Link href="/internships/dashboard" className="w-full">
          <Button className="w-full gradient-neon text-white" data-testid="button-continue">
            Continue Learning
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function InternshipsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const internships = mockInternships;

  const filteredInternships = internships.filter((internship) =>
    internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    internship.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Internships</span>
          </h1>
          <p className="text-muted-foreground">
            Gain real-world experience and earn certificates
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="px-3 py-1.5">
            <Zap className="h-4 w-4 mr-1 text-xp" />
            Your XP: {userXp.toLocaleString()}
          </Badge>
          <Badge variant="secondary" className="px-3 py-1.5">
            Level {userLevel}
          </Badge>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
          <Star className="h-5 w-5 text-neon-green" />
          Your Current Internship
        </h2>
        <MyInternshipCard />
      </div>

      <Tabs defaultValue="all" className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="free" data-testid="tab-free">Free</TabsTrigger>
            <TabsTrigger value="premium" data-testid="tab-premium">Premium</TabsTrigger>
            <TabsTrigger value="unlocked" data-testid="tab-unlocked">Unlocked</TabsTrigger>
          </TabsList>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search internships..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card/50"
              data-testid="input-search-internships"
            />
          </div>
        </div>

        <TabsContent value="all">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredInternships.map((internship) => (
              <InternshipCard key={internship.id} internship={internship} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="free">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredInternships
              .filter((i) => !i.isPaid)
              .map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="premium">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredInternships
              .filter((i) => i.isPaid)
              .map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="unlocked">
          <div className="grid md:grid-cols-2 gap-6">
            {filteredInternships
              .filter((i) => userXp >= (i.xpRequired || 0) && userLevel >= (i.levelRequired || 1))
              .map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
