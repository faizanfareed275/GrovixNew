import { Link } from "wouter";
import { ArrowRight, Zap, Trophy, Users, Briefcase, Star, TrendingUp, Award, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  { value: "50K+", label: "Active Users", icon: Users },
  { value: "1000+", label: "Challenges", icon: Trophy },
  { value: "500+", label: "Companies", icon: Briefcase },
  { value: "95%", label: "Success Rate", icon: TrendingUp },
];

const features = [
  {
    icon: Trophy,
    title: "Skill Challenges",
    description: "Complete real-world challenges to earn XP and level up your skills.",
    color: "neon-blue",
  },
  {
    icon: Award,
    title: "Internships",
    description: "Gain practical experience with structured internship programs.",
    color: "neon-purple",
  },
  {
    icon: Users,
    title: "Community",
    description: "Connect with like-minded developers and share your journey.",
    color: "neon-green",
  },
  {
    icon: Briefcase,
    title: "Job Opportunities",
    description: "Get discovered by top recruiters based on your verified skills.",
    color: "neon-pink",
  },
];

const testimonials = [
  {
    name: "Alex Chen",
    role: "Full Stack Developer",
    company: "TechCorp",
    content: "SkillForge helped me land my dream job. The challenge system really pushed me to improve.",
    avatar: "A",
    xp: 15420,
    level: 12,
  },
  {
    name: "Sarah Johnson",
    role: "Frontend Engineer",
    company: "StartupXYZ",
    content: "The community here is amazing. I learned more in 3 months than in a year of self-study.",
    avatar: "S",
    xp: 12890,
    level: 10,
  },
  {
    name: "Mike Williams",
    role: "Backend Developer",
    company: "BigTech Inc",
    content: "The internship program gave me real-world experience that was invaluable for my career.",
    avatar: "M",
    xp: 18750,
    level: 14,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-neon-green/15 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "2s" }} />

        <div className="container relative z-10 px-4 py-20 text-center">
          <Badge className="mb-6 bg-neon-blue/10 text-neon-blue border-neon-blue/30 px-4 py-1.5" data-testid="badge-beta">
            <Zap className="w-3 h-3 mr-1" />
            Now in Public Beta
          </Badge>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight" data-testid="text-hero-title">
            <span className="block text-foreground">Level Up Your</span>
            <span className="gradient-neon-text neon-text">Developer Career</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10" data-testid="text-hero-description">
            Complete challenges, earn XP, and unlock opportunities. Join thousands of developers building their skills and getting hired by top companies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/register">
              <Button size="lg" className="gradient-neon text-white font-semibold px-8 h-12 text-base" data-testid="button-get-started">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/challenges">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base" data-testid="button-explore">
                Explore Challenges
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-4 md:p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover-elevate transition-all"
                  style={{ animationDelay: `${index * 100}ms` }}
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <Icon className="h-6 w-6 text-neon-blue mx-auto mb-2" />
                  <p className="font-display text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-neon-purple/10 text-neon-purple border-neon-purple/30">
              Features
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-features-title">
              Everything You Need to <span className="text-neon-blue">Succeed</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A complete platform designed to help you build skills, gain experience, and launch your career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className={`relative overflow-visible bg-card/80 backdrop-blur-sm border-border hover:-translate-y-1 transition-all duration-300 group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-lg bg-${feature.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`h-6 w-6 text-${feature.color}`} />
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-neon-green/10 text-neon-green border-neon-green/30">
              How It Works
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-how-title">
              Your Path to <span className="text-neon-purple">Success</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Complete Challenges",
                description: "Take on real-world coding challenges that test and improve your skills.",
                icon: Target,
              },
              {
                step: "02",
                title: "Earn XP & Level Up",
                description: "Gain experience points for every challenge completed and climb the ranks.",
                icon: TrendingUp,
              },
              {
                step: "03",
                title: "Get Hired",
                description: "Showcase your verified skills to recruiters and land your dream job.",
                icon: Star,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative text-center p-8"
                  data-testid={`step-${item.step}`}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center font-display text-xl font-bold text-white">
                    {item.step}
                  </div>
                  <div className="mt-20">
                    <Icon className="h-8 w-8 text-neon-blue mx-auto mb-4" />
                    <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-neon-blue/50 to-transparent" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-neon-pink/10 text-neon-pink border-neon-pink/30">
              Testimonials
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-testimonials-title">
              Loved by <span className="text-neon-green">Developers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.name}
                className="bg-card/80 backdrop-blur-sm border-border"
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center font-bold text-neon-purple">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-3 text-sm">
                    <Badge variant="secondary" className="bg-xp/10 text-xp border-xp/30">
                      <Zap className="w-3 h-3 mr-1" />
                      {testimonial.xp.toLocaleString()} XP
                    </Badge>
                    <Badge variant="secondary">Level {testimonial.level}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container px-4">
          <Card className="relative overflow-hidden bg-gradient-to-r from-neon-blue/10 via-neon-purple/10 to-neon-pink/10 border-neon-blue/30">
            <CardContent className="p-8 md:p-16 text-center relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
                Ready to <span className="gradient-neon-text">Level Up</span>?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Join thousands of developers who are building their skills and advancing their careers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="gradient-neon text-white font-semibold px-8 h-12" data-testid="button-cta-signup">
                    Create Free Account
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/challenges">
                  <Button size="lg" variant="outline" className="h-12 px-8" data-testid="button-cta-browse">
                    Browse Challenges
                  </Button>
                </Link>
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px]" />
          </Card>
        </div>
      </section>

      <footer className="border-t border-border py-12 bg-muted/20">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-6 w-6 text-neon-blue" />
                <span className="font-display text-lg font-bold">
                  <span className="text-neon-blue">SKILL</span>FORGE
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Level up your developer career with real challenges and opportunities.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/challenges" className="hover:text-foreground transition-colors">Challenges</Link></li>
                <li><Link href="/internships" className="hover:text-foreground transition-colors">Internships</Link></li>
                <li><Link href="/jobs" className="hover:text-foreground transition-colors">Jobs</Link></li>
                <li><Link href="/leaderboard" className="hover:text-foreground transition-colors">Leaderboard</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/community" className="hover:text-foreground transition-colors">Feed</Link></li>
                <li><Link href="/discussions" className="hover:text-foreground transition-colors">Discussions</Link></li>
                <li><Link href="/events" className="hover:text-foreground transition-colors">Events</Link></li>
                <li><Link href="/guidelines" className="hover:text-foreground transition-colors">Guidelines</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="/careers" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} SkillForge. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
