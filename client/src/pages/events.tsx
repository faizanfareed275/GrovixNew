import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  ExternalLink,
  CalendarPlus,
  Filter,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Event, User } from "@shared/schema";

const mockEvents: (Event & { host: Partial<User> })[] = [
  {
    id: "1",
    hostId: "1",
    title: "React 19 Deep Dive Workshop",
    description: "Explore the latest features in React 19 including server components, actions, and more.",
    eventType: "workshop",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 60 * 60 * 2),
    location: null,
    isVirtual: true,
    meetingUrl: "https://meet.example.com/react19",
    thumbnailUrl: null,
    attendeesCount: 156,
    maxAttendees: 200,
    xpReward: 200,
    isActive: true,
    createdAt: new Date(),
    host: { name: "Sarah Chen", username: "sarahdev", level: 18, role: "mentor" },
  },
  {
    id: "2",
    hostId: "2",
    title: "Mock Interview Practice Session",
    description: "Practice technical interviews with peers. Get feedback and improve your interview skills.",
    eventType: "meetup",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 60 * 60 * 3),
    location: "San Francisco, CA",
    isVirtual: false,
    meetingUrl: null,
    thumbnailUrl: null,
    attendeesCount: 24,
    maxAttendees: 30,
    xpReward: 150,
    isActive: true,
    createdAt: new Date(),
    host: { name: "Alex Johnson", username: "alexj", level: 15, role: "mentor" },
  },
  {
    id: "3",
    hostId: "3",
    title: "System Design AMA",
    description: "Ask me anything about system design interviews. Learn from real interview experiences.",
    eventType: "ama",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7 + 1000 * 60 * 60),
    location: null,
    isVirtual: true,
    meetingUrl: "https://meet.example.com/system-design",
    thumbnailUrl: null,
    attendeesCount: 89,
    maxAttendees: null,
    xpReward: 100,
    isActive: true,
    createdAt: new Date(),
    host: { name: "Mike Williams", username: "mikew", level: 22, role: "mentor" },
  },
  {
    id: "4",
    hostId: "4",
    title: "Hackathon: Build a Full Stack App in 48 Hours",
    description: "Team up and build something amazing. Prizes for the best projects!",
    eventType: "hackathon",
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14),
    endTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 16),
    location: null,
    isVirtual: true,
    meetingUrl: "https://discord.gg/hackathon",
    thumbnailUrl: null,
    attendeesCount: 234,
    maxAttendees: 500,
    xpReward: 500,
    isActive: true,
    createdAt: new Date(),
    host: { name: "SkillForge Team", username: "skillforge", level: 99, role: "admin" },
  },
];

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function EventTypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    workshop: "bg-neon-blue/10 text-neon-blue border-neon-blue/30",
    meetup: "bg-neon-green/10 text-neon-green border-neon-green/30",
    ama: "bg-neon-purple/10 text-neon-purple border-neon-purple/30",
    hackathon: "bg-neon-pink/10 text-neon-pink border-neon-pink/30",
  };

  return (
    <Badge className={colors[type] || ""}>
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  );
}

function EventCard({ event }: { event: typeof mockEvents[0] }) {
  const spotsLeft = event.maxAttendees
    ? event.maxAttendees - event.attendeesCount
    : null;
  const isAlmostFull = spotsLeft !== null && spotsLeft < 10;

  return (
    <Card
      className="bg-card/80 backdrop-blur-sm border-border hover:-translate-y-1 hover:border-neon-blue/30 transition-all duration-300"
      data-testid={`event-card-${event.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <EventTypeBadge type={event.eventType} />
              {event.isVirtual ? (
                <Badge variant="secondary" className="text-xs">
                  <Video className="h-3 w-3 mr-1" />
                  Virtual
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-xs">
                  <MapPin className="h-3 w-3 mr-1" />
                  In-Person
                </Badge>
              )}
            </div>
            <h3 className="font-display text-lg font-semibold line-clamp-2">
              {event.title}
            </h3>
          </div>
          <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex flex-col items-center justify-center text-center">
            <span className="text-xs text-muted-foreground">
              {new Date(event.startTime).toLocaleDateString("en-US", { month: "short" })}
            </span>
            <span className="font-display text-xl font-bold">
              {new Date(event.startTime).getDate()}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {event.description}
        </p>

        <div className="flex flex-wrap gap-4 text-sm mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {formatDate(new Date(event.startTime))} at {formatTime(new Date(event.startTime))}
            </span>
          </div>
          {!event.isVirtual && event.location && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{event.location}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-neon-purple/20 text-neon-purple text-sm">
              {event.host.name?.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <span className="text-muted-foreground">Hosted by </span>
            <span className="font-medium">{event.host.name}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            {event.attendeesCount}
            {event.maxAttendees && ` / ${event.maxAttendees}`}
          </span>
          {isAlmostFull && (
            <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive">
              Only {spotsLeft} spots left
            </Badge>
          )}
          <Badge variant="secondary" className="text-xs bg-xp/10 text-xp border-xp/30">
            +{event.xpReward} XP
          </Badge>
        </div>
        <Button size="sm" className="gradient-neon text-white" data-testid={`button-rsvp-${event.id}`}>
          RSVP
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}

function UpcomingEventBanner({ event }: { event: typeof mockEvents[0] }) {
  const timeUntil = new Date(event.startTime).getTime() - Date.now();
  const hoursUntil = Math.floor(timeUntil / (1000 * 60 * 60));
  const daysUntil = Math.floor(hoursUntil / 24);

  return (
    <Card className="bg-gradient-to-r from-neon-blue/10 via-neon-purple/10 to-neon-pink/10 border-neon-blue/30 overflow-hidden relative">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <CardContent className="p-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Badge className="mb-2 bg-neon-blue/20 text-neon-blue border-neon-blue/30">
              <Calendar className="h-3 w-3 mr-1" />
              {daysUntil > 0 ? `In ${daysUntil} days` : `In ${hoursUntil} hours`}
            </Badge>
            <h2 className="font-display text-2xl font-bold mb-2">{event.title}</h2>
            <p className="text-muted-foreground">{event.description}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" data-testid="button-add-calendar">
              <CalendarPlus className="h-4 w-4 mr-2" />
              Add to Calendar
            </Button>
            <Button className="gradient-neon text-white" data-testid="button-join-now">
              Register Now
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function EventsPage() {
  const events = mockEvents;
  const nextEvent = events[0];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2" data-testid="text-page-title">
            <span className="gradient-neon-text">Events</span>
          </h1>
          <p className="text-muted-foreground">
            Join workshops, meetups, and hackathons
          </p>
        </div>
        <Button className="gradient-neon text-white" data-testid="button-host-event">
          <Calendar className="h-4 w-4 mr-2" />
          Host an Event
        </Button>
      </div>

      {nextEvent && (
        <div className="mb-8">
          <UpcomingEventBanner event={nextEvent} />
        </div>
      )}

      <Tabs defaultValue="upcoming" className="mb-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="upcoming" data-testid="tab-upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="workshops" data-testid="tab-workshops">Workshops</TabsTrigger>
          <TabsTrigger value="meetups" data-testid="tab-meetups">Meetups</TabsTrigger>
          <TabsTrigger value="hackathons" data-testid="tab-hackathons">Hackathons</TabsTrigger>
          <TabsTrigger value="past" data-testid="tab-past">Past Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="workshops" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {events
              .filter((e) => e.eventType === "workshop")
              .map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="meetups" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {events
              .filter((e) => e.eventType === "meetup")
              .map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="hackathons" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {events
              .filter((e) => e.eventType === "hackathon")
              .map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm border-border">
            <CardContent className="py-16 text-center">
              <Calendar className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2">No past events</h3>
              <p className="text-muted-foreground">
                Check back later to see recordings and resources from past events
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
