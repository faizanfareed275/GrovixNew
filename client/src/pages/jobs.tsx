import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  Building2,
  Zap,
  Filter,
  ChevronRight,
  Globe,
  Users,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import type { Job, Company } from "@shared/schema";

const mockJobs: (Job & { company: Company })[] = [
  {
    id: "1",
    companyId: "1",
    title: "Senior Frontend Developer",
    description: "We're looking for an experienced frontend developer to join our team and build amazing user experiences.",
    requirements: ["5+ years experience", "React/TypeScript", "Design systems"],
    skills: ["React", "TypeScript", "CSS", "Node.js"],
    location: "San Francisco, CA",
    isRemote: true,
    salaryMin: 150000,
    salaryMax: 200000,
    xpRequired: 10000,
    levelRequired: 10,
    applicationsCount: 45,
    isActive: true,
    createdAt: new Date(),
    company: {
      id: "1",
      name: "TechCorp",
      description: "Leading tech company",
      logoUrl: null,
      bannerUrl: null,
      website: "https://techcorp.com",
      industry: "Technology",
      size: "1000-5000",
      location: "San Francisco, CA",
      createdAt: new Date(),
    },
  },
  {
    id: "2",
    companyId: "2",
    title: "Full Stack Engineer",
    description: "Join our engineering team to build scalable applications that serve millions of users.",
    requirements: ["3+ years experience", "Node.js/React", "PostgreSQL"],
    skills: ["Node.js", "React", "PostgreSQL", "AWS"],
    location: "Remote",
    isRemote: true,
    salaryMin: 120000,
    salaryMax: 160000,
    xpRequired: 5000,
    levelRequired: 6,
    applicationsCount: 72,
    isActive: true,
    createdAt: new Date(),
    company: {
      id: "2",
      name: "StartupXYZ",
      description: "Fast-growing startup",
      logoUrl: null,
      bannerUrl: null,
      website: "https://startupxyz.com",
      industry: "SaaS",
      size: "50-200",
      location: "New York, NY",
      createdAt: new Date(),
    },
  },
  {
    id: "3",
    companyId: "3",
    title: "Backend Developer",
    description: "We need a backend developer to help us scale our infrastructure and build new features.",
    requirements: ["4+ years experience", "Go/Python", "Microservices"],
    skills: ["Go", "Python", "Kubernetes", "PostgreSQL"],
    location: "Austin, TX",
    isRemote: false,
    salaryMin: 130000,
    salaryMax: 170000,
    xpRequired: 8000,
    levelRequired: 8,
    applicationsCount: 28,
    isActive: true,
    createdAt: new Date(),
    company: {
      id: "3",
      name: "DataFlow Inc",
      description: "Data infrastructure company",
      logoUrl: null,
      bannerUrl: null,
      website: "https://dataflow.com",
      industry: "Data",
      size: "200-500",
      location: "Austin, TX",
      createdAt: new Date(),
    },
  },
];

function formatSalary(min?: number | null, max?: number | null): string {
  if (!min && !max) return "Competitive";
  if (min && max) return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  if (min) return `$${(min / 1000).toFixed(0)}k+`;
  return `Up to $${((max || 0) / 1000).toFixed(0)}k`;
}

function JobCard({ job }: { job: typeof mockJobs[0] }) {
  return (
    <Card
      className="bg-card/80 backdrop-blur-sm border-border hover:-translate-y-1 hover:border-neon-blue/30 transition-all duration-300 group"
      data-testid={`job-card-${job.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 rounded-lg ring-2 ring-border">
            <AvatarImage src={job.company.logoUrl || undefined} />
            <AvatarFallback className="rounded-lg bg-neon-purple/20 text-neon-purple font-bold">
              {job.company.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-semibold group-hover:text-neon-blue transition-colors line-clamp-1">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{job.company.name}</span>
              {job.isRemote && (
                <Badge variant="secondary" className="text-xs bg-neon-green/10 text-neon-green border-neon-green/30">
                  <Globe className="h-3 w-3 mr-1" />
                  Remote
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {job.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(job.skills as string[]).slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>{formatSalary(job.salaryMin, job.salaryMax)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1 text-xp">
            <Zap className="h-4 w-4" />
            {job.xpRequired?.toLocaleString() || 0}+ XP
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            {job.applicationsCount} applied
          </span>
        </div>
        <Link href={`/jobs/${job.id}`}>
          <Button size="sm" className="gradient-neon text-white" data-testid={`button-apply-${job.id}`}>
            View Job
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

function JobCardSkeleton() {
  return (
    <Card className="bg-card/80">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Skeleton className="h-12 w-12 rounded-lg" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-4" />
        <div className="flex gap-2 mb-4">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
      </CardContent>
      <CardFooter className="pt-4">
        <Skeleton className="h-8 w-24" />
      </CardFooter>
    </Card>
  );
}

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const jobs = mockJobs;

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRemote = !remoteOnly || job.isRemote;
    return matchesSearch && matchesRemote;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Job Board</span>
          </h1>
          <p className="text-muted-foreground">
            Find opportunities that match your skills
          </p>
        </div>
        <Badge variant="secondary" className="px-4 py-2">
          <Briefcase className="h-4 w-4 mr-2" />
          {jobs.length} Open Positions
        </Badge>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 space-y-6 flex-shrink-0">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardHeader className="pb-3">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <Select defaultValue="all">
                  <SelectTrigger data-testid="select-location">
                    <SelectValue placeholder="All locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="sf">San Francisco</SelectItem>
                    <SelectItem value="nyc">New York</SelectItem>
                    <SelectItem value="austin">Austin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Experience</label>
                <Select defaultValue="all">
                  <SelectTrigger data-testid="select-experience">
                    <SelectValue placeholder="Any experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Experience</SelectItem>
                    <SelectItem value="entry">Entry Level (0-2 yrs)</SelectItem>
                    <SelectItem value="mid">Mid Level (3-5 yrs)</SelectItem>
                    <SelectItem value="senior">Senior (5+ yrs)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote"
                  checked={remoteOnly}
                  onCheckedChange={(checked) => setRemoteOnly(checked as boolean)}
                  data-testid="checkbox-remote"
                />
                <label htmlFor="remote" className="text-sm font-medium cursor-pointer">
                  Remote Only
                </label>
              </div>

              <Button variant="outline" className="w-full" data-testid="button-clear-filters">
                Clear Filters
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-3">
                Are you a recruiter looking to hire top talent?
              </p>
              <Link href="/recruiters">
                <Button className="w-full gradient-neon text-white" data-testid="button-post-job">
                  Post a Job
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </aside>

        <div className="flex-1">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card/50"
                data-testid="input-search-jobs"
              />
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <Card className="bg-card/80 backdrop-blur-sm border-border">
              <CardContent className="py-16 text-center">
                <Briefcase className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold mb-2">No jobs found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filters
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setRemoteOnly(false);
                  }}
                  data-testid="button-reset-search"
                >
                  Reset Search
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
