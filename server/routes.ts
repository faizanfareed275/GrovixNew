import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import {
  insertUserSchema, insertChallengeSchema, insertChallengeSubmissionSchema,
  insertReviewSchema, insertInternshipSchema, insertCommunityPostSchema,
  insertPostCommentSchema, insertDiscussionThreadSchema, insertDiscussionReplySchema,
  insertEventSchema, insertEventRegistrationSchema, insertJobSchema,
  insertJobApplicationSchema, insertMessageSchema, insertCompanySchema,
} from "@shared/schema";

const JWT_SECRET = process.env.SESSION_SECRET || "skillforge-secret-key";

interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; role: string };
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

function optionalAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string; role: string };
      req.user = decoded;
    } catch {}
  }
  next();
}

function requireRole(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
  };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/auth/register", async (req, res) => {
    try {
      const schema = insertUserSchema.extend({
        password: z.string().min(6),
      });
      const data = schema.parse(req.body);
      
      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(400).json({ error: "Email already registered" });
      }
      
      const existingUsername = await storage.getUserByUsername(data.username);
      if (existingUsername) {
        return res.status(400).json({ error: "Username already taken" });
      }
      
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await storage.createUser({ ...data, password: hashedPassword });
      
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.get("/api/users/:id", optionalAuth, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.patch("/api/users/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      if (req.user!.id !== req.params.id && req.user!.role !== "admin") {
        return res.status(403).json({ error: "Cannot update other users" });
      }
      
      const { password, role, xpTotal, level, ...updateData } = req.body;
      const user = await storage.updateUser(req.params.id, updateData);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  app.get("/api/leaderboard", async (req, res) => {
    try {
      const limit = Math.min(parseInt(req.query.limit as string) || 100, 100);
      const users = await storage.getLeaderboard(limit);
      const sanitized = users.map(({ password: _, ...u }) => u);
      res.json(sanitized);
    } catch {
      res.status(500).json({ error: "Failed to get leaderboard" });
    }
  });

  app.get("/api/users/:id/followers", async (req, res) => {
    try {
      const followers = await storage.getFollowers(req.params.id);
      const sanitized = followers.map(({ password: _, ...u }) => u);
      res.json(sanitized);
    } catch {
      res.status(500).json({ error: "Failed to get followers" });
    }
  });

  app.get("/api/users/:id/following", async (req, res) => {
    try {
      const following = await storage.getFollowing(req.params.id);
      const sanitized = following.map(({ password: _, ...u }) => u);
      res.json(sanitized);
    } catch {
      res.status(500).json({ error: "Failed to get following" });
    }
  });

  app.post("/api/users/:id/follow", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const isAlreadyFollowing = await storage.isFollowing(req.params.id, req.user!.id);
      if (isAlreadyFollowing) {
        return res.status(400).json({ error: "Already following" });
      }
      
      await storage.followUser({ userId: req.params.id, followerId: req.user!.id });
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to follow user" });
    }
  });

  app.delete("/api/users/:id/follow", authMiddleware, async (req: AuthRequest, res) => {
    try {
      await storage.unfollowUser(req.params.id, req.user!.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to unfollow user" });
    }
  });

  app.get("/api/challenges", async (req, res) => {
    try {
      const { category, difficulty } = req.query;
      const challenges = await storage.getChallenges(50, category as string, difficulty as string);
      res.json(challenges);
    } catch {
      res.status(500).json({ error: "Failed to get challenges" });
    }
  });

  app.get("/api/challenges/:id", async (req, res) => {
    try {
      const challenge = await storage.getChallenge(req.params.id);
      if (!challenge) {
        return res.status(404).json({ error: "Challenge not found" });
      }
      res.json(challenge);
    } catch {
      res.status(500).json({ error: "Failed to get challenge" });
    }
  });

  app.post("/api/challenges", authMiddleware, requireRole("admin", "mentor"), async (req: AuthRequest, res) => {
    try {
      const data = insertChallengeSchema.parse(req.body);
      const challenge = await storage.createChallenge(data);
      res.json(challenge);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create challenge" });
    }
  });

  app.post("/api/challenges/:id/submit", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertChallengeSubmissionSchema.parse({
        ...req.body,
        challengeId: req.params.id,
        userId: req.user!.id,
      });
      const submission = await storage.createChallengeSubmission(data);
      res.json(submission);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to submit challenge" });
    }
  });

  app.get("/api/challenges/:id/submissions", async (req, res) => {
    try {
      const submissions = await storage.getChallengeSubmissions(req.params.id);
      res.json(submissions);
    } catch {
      res.status(500).json({ error: "Failed to get submissions" });
    }
  });

  app.patch("/api/submissions/:id/status", authMiddleware, requireRole("admin", "mentor"), async (req: AuthRequest, res) => {
    try {
      const { status } = req.body;
      const submission = await storage.updateChallengeSubmissionStatus(req.params.id, status);
      
      if (status === "xp_awarded" && submission) {
        const challenge = await storage.getChallenge(submission.challengeId);
        if (challenge) {
          await storage.addXpEvent(
            submission.userId,
            "challenge",
            challenge.xpReward,
            `Completed: ${challenge.title}`,
            challenge.id
          );
        }
      }
      
      res.json(submission);
    } catch {
      res.status(500).json({ error: "Failed to update submission" });
    }
  });

  app.post("/api/submissions/:id/review", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertReviewSchema.parse({
        ...req.body,
        submissionId: req.params.id,
        reviewerId: req.user!.id,
        isMentor: req.user!.role === "mentor" || req.user!.role === "admin",
      });
      const review = await storage.createReview(data);
      res.json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create review" });
    }
  });

  app.get("/api/internships", async (req, res) => {
    try {
      const internships = await storage.getInternships();
      res.json(internships);
    } catch {
      res.status(500).json({ error: "Failed to get internships" });
    }
  });

  app.get("/api/internships/:id", async (req, res) => {
    try {
      const internship = await storage.getInternship(req.params.id);
      if (!internship) {
        return res.status(404).json({ error: "Internship not found" });
      }
      res.json(internship);
    } catch {
      res.status(500).json({ error: "Failed to get internship" });
    }
  });

  app.get("/api/internships/:id/tasks", async (req, res) => {
    try {
      const tasks = await storage.getInternshipTasks(req.params.id);
      res.json(tasks);
    } catch {
      res.status(500).json({ error: "Failed to get tasks" });
    }
  });

  app.post("/api/internships/:id/enroll", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      const internship = await storage.getInternship(req.params.id);
      
      if (!internship) {
        return res.status(404).json({ error: "Internship not found" });
      }
      
      if (user!.xpTotal < (internship.xpRequired || 0)) {
        return res.status(403).json({ error: "Not enough XP to enroll" });
      }
      
      if (user!.level < (internship.levelRequired || 1)) {
        return res.status(403).json({ error: "Level too low to enroll" });
      }
      
      const enrollment = await storage.enrollInInternship({
        internshipId: req.params.id,
        userId: req.user!.id,
        status: "active",
        progress: 0,
      });
      
      res.json(enrollment);
    } catch {
      res.status(500).json({ error: "Failed to enroll" });
    }
  });

  app.get("/api/my/enrollments", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const enrollments = await storage.getUserEnrollments(req.user!.id);
      res.json(enrollments);
    } catch {
      res.status(500).json({ error: "Failed to get enrollments" });
    }
  });

  app.get("/api/community/posts", async (req, res) => {
    try {
      const posts = await storage.getCommunityPosts();
      res.json(posts);
    } catch {
      res.status(500).json({ error: "Failed to get posts" });
    }
  });

  app.post("/api/community/posts", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertCommunityPostSchema.parse({
        ...req.body,
        authorId: req.user!.id,
      });
      const post = await storage.createCommunityPost(data);
      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  app.post("/api/community/posts/:id/like", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const isLiked = await storage.isPostLiked(req.params.id, req.user!.id);
      if (isLiked) {
        await storage.unlikePost(req.params.id, req.user!.id);
      } else {
        await storage.likePost(req.params.id, req.user!.id);
      }
      res.json({ liked: !isLiked });
    } catch {
      res.status(500).json({ error: "Failed to toggle like" });
    }
  });

  app.get("/api/community/posts/:id/comments", async (req, res) => {
    try {
      const comments = await storage.getPostComments(req.params.id);
      res.json(comments);
    } catch {
      res.status(500).json({ error: "Failed to get comments" });
    }
  });

  app.post("/api/community/posts/:id/comments", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertPostCommentSchema.parse({
        ...req.body,
        postId: req.params.id,
        authorId: req.user!.id,
      });
      const comment = await storage.createPostComment(data);
      res.json(comment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create comment" });
    }
  });

  app.get("/api/discussions", async (req, res) => {
    try {
      const { topic } = req.query;
      const threads = await storage.getDiscussionThreads(topic as string);
      res.json(threads);
    } catch {
      res.status(500).json({ error: "Failed to get discussions" });
    }
  });

  app.get("/api/discussions/:id", async (req, res) => {
    try {
      const thread = await storage.getDiscussionThread(req.params.id);
      if (!thread) {
        return res.status(404).json({ error: "Thread not found" });
      }
      await storage.incrementThreadViews(req.params.id);
      res.json(thread);
    } catch {
      res.status(500).json({ error: "Failed to get thread" });
    }
  });

  app.post("/api/discussions", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertDiscussionThreadSchema.parse({
        ...req.body,
        authorId: req.user!.id,
      });
      const thread = await storage.createDiscussionThread(data);
      res.json(thread);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create thread" });
    }
  });

  app.get("/api/discussions/:id/replies", async (req, res) => {
    try {
      const replies = await storage.getDiscussionReplies(req.params.id);
      res.json(replies);
    } catch {
      res.status(500).json({ error: "Failed to get replies" });
    }
  });

  app.post("/api/discussions/:id/replies", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertDiscussionReplySchema.parse({
        ...req.body,
        threadId: req.params.id,
        authorId: req.user!.id,
      });
      const reply = await storage.createDiscussionReply(data);
      
      await storage.addXpEvent(req.user!.id, "discussion", 10, "Posted a reply");
      
      res.json(reply);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create reply" });
    }
  });

  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch {
      res.status(500).json({ error: "Failed to get events" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      res.json(event);
    } catch {
      res.status(500).json({ error: "Failed to get event" });
    }
  });

  app.post("/api/events", authMiddleware, requireRole("admin", "mentor"), async (req: AuthRequest, res) => {
    try {
      const data = insertEventSchema.parse({
        ...req.body,
        hostId: req.user!.id,
      });
      const event = await storage.createEvent(data);
      res.json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create event" });
    }
  });

  app.post("/api/events/:id/register", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const isRegistered = await storage.isRegisteredForEvent(req.params.id, req.user!.id);
      if (isRegistered) {
        return res.status(400).json({ error: "Already registered" });
      }
      
      const registration = await storage.registerForEvent({
        eventId: req.params.id,
        userId: req.user!.id,
      });
      
      res.json(registration);
    } catch {
      res.status(500).json({ error: "Failed to register" });
    }
  });

  app.get("/api/my/event-registrations", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const registrations = await storage.getUserEventRegistrations(req.user!.id);
      res.json(registrations);
    } catch {
      res.status(500).json({ error: "Failed to get registrations" });
    }
  });

  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch {
      res.status(500).json({ error: "Failed to get companies" });
    }
  });

  app.post("/api/companies", authMiddleware, requireRole("admin", "recruiter"), async (req: AuthRequest, res) => {
    try {
      const data = insertCompanySchema.parse(req.body);
      const company = await storage.createCompany(data);
      res.json(company);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create company" });
    }
  });

  app.get("/api/jobs", async (req, res) => {
    try {
      const remote = req.query.remote === "true" ? true : req.query.remote === "false" ? false : undefined;
      const jobs = await storage.getJobs(50, remote);
      res.json(jobs);
    } catch {
      res.status(500).json({ error: "Failed to get jobs" });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch {
      res.status(500).json({ error: "Failed to get job" });
    }
  });

  app.post("/api/jobs", authMiddleware, requireRole("admin", "recruiter"), async (req: AuthRequest, res) => {
    try {
      const data = insertJobSchema.parse(req.body);
      const job = await storage.createJob(data);
      res.json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create job" });
    }
  });

  app.post("/api/jobs/:id/apply", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertJobApplicationSchema.parse({
        ...req.body,
        jobId: req.params.id,
        userId: req.user!.id,
      });
      const application = await storage.applyForJob(data);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to apply" });
    }
  });

  app.get("/api/my/applications", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const applications = await storage.getUserJobApplications(req.user!.id);
      res.json(applications);
    } catch {
      res.status(500).json({ error: "Failed to get applications" });
    }
  });

  app.get("/api/messages", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const conversations = await storage.getConversations(req.user!.id);
      res.json(conversations);
    } catch {
      res.status(500).json({ error: "Failed to get conversations" });
    }
  });

  app.get("/api/messages/:userId", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const messages = await storage.getMessages(req.user!.id, req.params.userId);
      await storage.markMessagesAsRead(req.user!.id, req.params.userId);
      res.json(messages);
    } catch {
      res.status(500).json({ error: "Failed to get messages" });
    }
  });

  app.post("/api/messages/:userId", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertMessageSchema.parse({
        content: req.body.content,
        senderId: req.user!.id,
        receiverId: req.params.userId,
      });
      const message = await storage.sendMessage(data);
      res.json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  app.get("/api/notifications", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const notifications = await storage.getNotifications(req.user!.id);
      res.json(notifications);
    } catch {
      res.status(500).json({ error: "Failed to get notifications" });
    }
  });

  app.patch("/api/notifications/:id/read", authMiddleware, async (req: AuthRequest, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to mark as read" });
    }
  });

  app.patch("/api/notifications/read-all", authMiddleware, async (req: AuthRequest, res) => {
    try {
      await storage.markAllNotificationsAsRead(req.user!.id);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: "Failed to mark all as read" });
    }
  });

  app.get("/api/my/xp-events", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const events = await storage.getXpEvents(req.user!.id);
      res.json(events);
    } catch {
      res.status(500).json({ error: "Failed to get XP events" });
    }
  });

  return httpServer;
}
