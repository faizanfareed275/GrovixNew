import { db } from "./db";
import { eq, desc, and, or, ilike, sql } from "drizzle-orm";
import {
  users, followers, xpEvents, challenges, challengeSubmissions, reviews,
  internships, internshipTasks, internshipEnrollments, internshipTaskSubmissions,
  communityPosts, postComments, postLikes, discussionThreads, discussionReplies,
  events, eventRegistrations, companies, jobs, jobApplications, messages, notifications,
  type User, type InsertUser, type Challenge, type InsertChallenge,
  type ChallengeSubmission, type InsertChallengeSubmission, type Review, type InsertReview,
  type Internship, type InsertInternship, type InternshipTask, type InsertInternshipTask,
  type InternshipEnrollment, type InsertInternshipEnrollment,
  type CommunityPost, type InsertCommunityPost, type PostComment, type InsertPostComment,
  type DiscussionThread, type InsertDiscussionThread, type DiscussionReply, type InsertDiscussionReply,
  type Event, type InsertEvent, type EventRegistration, type InsertEventRegistration,
  type Company, type InsertCompany, type Job, type InsertJob,
  type JobApplication, type InsertJobApplication, type Message, type InsertMessage,
  type Notification, type InsertNotification, type Follower, type InsertFollower,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined>;
  getLeaderboard(limit?: number): Promise<User[]>;

  getFollowers(userId: string): Promise<User[]>;
  getFollowing(userId: string): Promise<User[]>;
  followUser(data: InsertFollower): Promise<Follower>;
  unfollowUser(userId: string, followerId: string): Promise<void>;
  isFollowing(userId: string, followerId: string): Promise<boolean>;

  addXpEvent(userId: string, sourceType: string, xpAmount: number, description?: string, sourceId?: string): Promise<void>;
  getXpEvents(userId: string, limit?: number): Promise<any[]>;

  getChallenges(limit?: number, category?: string, difficulty?: string): Promise<Challenge[]>;
  getChallenge(id: string): Promise<Challenge | undefined>;
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  updateChallenge(id: string, data: Partial<InsertChallenge>): Promise<Challenge | undefined>;

  getChallengeSubmissions(challengeId: string): Promise<ChallengeSubmission[]>;
  getUserChallengeSubmissions(userId: string): Promise<ChallengeSubmission[]>;
  createChallengeSubmission(submission: InsertChallengeSubmission): Promise<ChallengeSubmission>;
  updateChallengeSubmissionStatus(id: string, status: string): Promise<ChallengeSubmission | undefined>;

  createReview(review: InsertReview): Promise<Review>;
  getSubmissionReviews(submissionId: string): Promise<Review[]>;

  getInternships(limit?: number): Promise<Internship[]>;
  getInternship(id: string): Promise<Internship | undefined>;
  createInternship(internship: InsertInternship): Promise<Internship>;
  getInternshipTasks(internshipId: string): Promise<InternshipTask[]>;
  createInternshipTask(task: InsertInternshipTask): Promise<InternshipTask>;

  enrollInInternship(enrollment: InsertInternshipEnrollment): Promise<InternshipEnrollment>;
  getUserEnrollments(userId: string): Promise<InternshipEnrollment[]>;
  getEnrollment(id: string): Promise<InternshipEnrollment | undefined>;
  updateEnrollmentProgress(id: string, progress: number): Promise<InternshipEnrollment | undefined>;

  getCommunityPosts(limit?: number): Promise<CommunityPost[]>;
  getCommunityPost(id: string): Promise<CommunityPost | undefined>;
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
  deleteCommunityPost(id: string): Promise<void>;
  likePost(postId: string, userId: string): Promise<void>;
  unlikePost(postId: string, userId: string): Promise<void>;
  isPostLiked(postId: string, userId: string): Promise<boolean>;
  getPostComments(postId: string): Promise<PostComment[]>;
  createPostComment(comment: InsertPostComment): Promise<PostComment>;

  getDiscussionThreads(topic?: string, limit?: number): Promise<DiscussionThread[]>;
  getDiscussionThread(id: string): Promise<DiscussionThread | undefined>;
  createDiscussionThread(thread: InsertDiscussionThread): Promise<DiscussionThread>;
  getDiscussionReplies(threadId: string): Promise<DiscussionReply[]>;
  createDiscussionReply(reply: InsertDiscussionReply): Promise<DiscussionReply>;
  incrementThreadViews(id: string): Promise<void>;

  getEvents(limit?: number): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  registerForEvent(registration: InsertEventRegistration): Promise<EventRegistration>;
  getUserEventRegistrations(userId: string): Promise<EventRegistration[]>;
  isRegisteredForEvent(eventId: string, userId: string): Promise<boolean>;

  getCompanies(): Promise<Company[]>;
  getCompany(id: string): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;

  getJobs(limit?: number, remote?: boolean): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  applyForJob(application: InsertJobApplication): Promise<JobApplication>;
  getUserJobApplications(userId: string): Promise<JobApplication[]>;
  getJobApplications(jobId: string): Promise<JobApplication[]>;

  getConversations(userId: string): Promise<any[]>;
  getMessages(userId: string, otherUserId: string): Promise<Message[]>;
  sendMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(userId: string, otherUserId: string): Promise<void>;

  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
  markAllNotificationsAsRead(userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
  }

  async getLeaderboard(limit = 100): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.xpTotal)).limit(limit);
  }

  async getFollowers(userId: string): Promise<User[]> {
    const result = await db.select({ follower: users })
      .from(followers)
      .innerJoin(users, eq(followers.followerId, users.id))
      .where(eq(followers.userId, userId));
    return result.map(r => r.follower);
  }

  async getFollowing(userId: string): Promise<User[]> {
    const result = await db.select({ user: users })
      .from(followers)
      .innerJoin(users, eq(followers.userId, users.id))
      .where(eq(followers.followerId, userId));
    return result.map(r => r.user);
  }

  async followUser(data: InsertFollower): Promise<Follower> {
    const [follower] = await db.insert(followers).values(data).returning();
    return follower;
  }

  async unfollowUser(userId: string, followerId: string): Promise<void> {
    await db.delete(followers).where(and(eq(followers.userId, userId), eq(followers.followerId, followerId)));
  }

  async isFollowing(userId: string, followerId: string): Promise<boolean> {
    const [result] = await db.select().from(followers)
      .where(and(eq(followers.userId, userId), eq(followers.followerId, followerId)));
    return !!result;
  }

  async addXpEvent(userId: string, sourceType: string, xpAmount: number, description?: string, sourceId?: string): Promise<void> {
    await db.insert(xpEvents).values({ userId, sourceType, xpAmount, description, sourceId });
    await db.update(users).set({ xpTotal: sql`${users.xpTotal} + ${xpAmount}` }).where(eq(users.id, userId));
  }

  async getXpEvents(userId: string, limit = 50): Promise<any[]> {
    return db.select().from(xpEvents).where(eq(xpEvents.userId, userId)).orderBy(desc(xpEvents.createdAt)).limit(limit);
  }

  async getChallenges(limit = 50, category?: string, difficulty?: string): Promise<Challenge[]> {
    let query = db.select().from(challenges).where(eq(challenges.isActive, true));
    if (category) {
      query = query.where(eq(challenges.category, category)) as any;
    }
    if (difficulty) {
      query = query.where(eq(challenges.difficulty, difficulty as any)) as any;
    }
    return query.orderBy(desc(challenges.createdAt)).limit(limit);
  }

  async getChallenge(id: string): Promise<Challenge | undefined> {
    const [challenge] = await db.select().from(challenges).where(eq(challenges.id, id));
    return challenge;
  }

  async createChallenge(challenge: InsertChallenge): Promise<Challenge> {
    const [result] = await db.insert(challenges).values(challenge).returning();
    return result;
  }

  async updateChallenge(id: string, data: Partial<InsertChallenge>): Promise<Challenge | undefined> {
    const [result] = await db.update(challenges).set(data).where(eq(challenges.id, id)).returning();
    return result;
  }

  async getChallengeSubmissions(challengeId: string): Promise<ChallengeSubmission[]> {
    return db.select().from(challengeSubmissions).where(eq(challengeSubmissions.challengeId, challengeId));
  }

  async getUserChallengeSubmissions(userId: string): Promise<ChallengeSubmission[]> {
    return db.select().from(challengeSubmissions).where(eq(challengeSubmissions.userId, userId));
  }

  async createChallengeSubmission(submission: InsertChallengeSubmission): Promise<ChallengeSubmission> {
    const [result] = await db.insert(challengeSubmissions).values(submission).returning();
    return result;
  }

  async updateChallengeSubmissionStatus(id: string, status: string): Promise<ChallengeSubmission | undefined> {
    const [result] = await db.update(challengeSubmissions)
      .set({ status: status as any })
      .where(eq(challengeSubmissions.id, id))
      .returning();
    return result;
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [result] = await db.insert(reviews).values(review).returning();
    return result;
  }

  async getSubmissionReviews(submissionId: string): Promise<Review[]> {
    return db.select().from(reviews).where(eq(reviews.submissionId, submissionId));
  }

  async getInternships(limit = 50): Promise<Internship[]> {
    return db.select().from(internships).where(eq(internships.isActive, true)).orderBy(desc(internships.createdAt)).limit(limit);
  }

  async getInternship(id: string): Promise<Internship | undefined> {
    const [internship] = await db.select().from(internships).where(eq(internships.id, id));
    return internship;
  }

  async createInternship(internship: InsertInternship): Promise<Internship> {
    const [result] = await db.insert(internships).values(internship).returning();
    return result;
  }

  async getInternshipTasks(internshipId: string): Promise<InternshipTask[]> {
    return db.select().from(internshipTasks)
      .where(eq(internshipTasks.internshipId, internshipId))
      .orderBy(internshipTasks.orderIndex);
  }

  async createInternshipTask(task: InsertInternshipTask): Promise<InternshipTask> {
    const [result] = await db.insert(internshipTasks).values(task).returning();
    return result;
  }

  async enrollInInternship(enrollment: InsertInternshipEnrollment): Promise<InternshipEnrollment> {
    const [result] = await db.insert(internshipEnrollments).values(enrollment).returning();
    return result;
  }

  async getUserEnrollments(userId: string): Promise<InternshipEnrollment[]> {
    return db.select().from(internshipEnrollments).where(eq(internshipEnrollments.userId, userId));
  }

  async getEnrollment(id: string): Promise<InternshipEnrollment | undefined> {
    const [enrollment] = await db.select().from(internshipEnrollments).where(eq(internshipEnrollments.id, id));
    return enrollment;
  }

  async updateEnrollmentProgress(id: string, progress: number): Promise<InternshipEnrollment | undefined> {
    const [result] = await db.update(internshipEnrollments)
      .set({ progress })
      .where(eq(internshipEnrollments.id, id))
      .returning();
    return result;
  }

  async getCommunityPosts(limit = 50): Promise<CommunityPost[]> {
    return db.select().from(communityPosts).orderBy(desc(communityPosts.createdAt)).limit(limit);
  }

  async getCommunityPost(id: string): Promise<CommunityPost | undefined> {
    const [post] = await db.select().from(communityPosts).where(eq(communityPosts.id, id));
    return post;
  }

  async createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost> {
    const [result] = await db.insert(communityPosts).values(post).returning();
    return result;
  }

  async deleteCommunityPost(id: string): Promise<void> {
    await db.delete(communityPosts).where(eq(communityPosts.id, id));
  }

  async likePost(postId: string, userId: string): Promise<void> {
    await db.insert(postLikes).values({ postId, userId });
    await db.update(communityPosts).set({ likesCount: sql`${communityPosts.likesCount} + 1` }).where(eq(communityPosts.id, postId));
  }

  async unlikePost(postId: string, userId: string): Promise<void> {
    await db.delete(postLikes).where(and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)));
    await db.update(communityPosts).set({ likesCount: sql`${communityPosts.likesCount} - 1` }).where(eq(communityPosts.id, postId));
  }

  async isPostLiked(postId: string, userId: string): Promise<boolean> {
    const [result] = await db.select().from(postLikes)
      .where(and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)));
    return !!result;
  }

  async getPostComments(postId: string): Promise<PostComment[]> {
    return db.select().from(postComments).where(eq(postComments.postId, postId)).orderBy(postComments.createdAt);
  }

  async createPostComment(comment: InsertPostComment): Promise<PostComment> {
    const [result] = await db.insert(postComments).values(comment).returning();
    await db.update(communityPosts).set({ commentsCount: sql`${communityPosts.commentsCount} + 1` }).where(eq(communityPosts.id, comment.postId));
    return result;
  }

  async getDiscussionThreads(topic?: string, limit = 50): Promise<DiscussionThread[]> {
    if (topic) {
      return db.select().from(discussionThreads)
        .where(eq(discussionThreads.topic, topic))
        .orderBy(desc(discussionThreads.isPinned), desc(discussionThreads.createdAt))
        .limit(limit);
    }
    return db.select().from(discussionThreads)
      .orderBy(desc(discussionThreads.isPinned), desc(discussionThreads.createdAt))
      .limit(limit);
  }

  async getDiscussionThread(id: string): Promise<DiscussionThread | undefined> {
    const [thread] = await db.select().from(discussionThreads).where(eq(discussionThreads.id, id));
    return thread;
  }

  async createDiscussionThread(thread: InsertDiscussionThread): Promise<DiscussionThread> {
    const [result] = await db.insert(discussionThreads).values(thread).returning();
    return result;
  }

  async getDiscussionReplies(threadId: string): Promise<DiscussionReply[]> {
    return db.select().from(discussionReplies)
      .where(eq(discussionReplies.threadId, threadId))
      .orderBy(discussionReplies.createdAt);
  }

  async createDiscussionReply(reply: InsertDiscussionReply): Promise<DiscussionReply> {
    const [result] = await db.insert(discussionReplies).values(reply).returning();
    await db.update(discussionThreads)
      .set({ repliesCount: sql`${discussionThreads.repliesCount} + 1` })
      .where(eq(discussionThreads.id, reply.threadId));
    return result;
  }

  async incrementThreadViews(id: string): Promise<void> {
    await db.update(discussionThreads)
      .set({ viewsCount: sql`${discussionThreads.viewsCount} + 1` })
      .where(eq(discussionThreads.id, id));
  }

  async getEvents(limit = 50): Promise<Event[]> {
    return db.select().from(events)
      .where(eq(events.isActive, true))
      .orderBy(events.startTime)
      .limit(limit);
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [result] = await db.insert(events).values(event).returning();
    return result;
  }

  async registerForEvent(registration: InsertEventRegistration): Promise<EventRegistration> {
    const [result] = await db.insert(eventRegistrations).values(registration).returning();
    await db.update(events)
      .set({ attendeesCount: sql`${events.attendeesCount} + 1` })
      .where(eq(events.id, registration.eventId));
    return result;
  }

  async getUserEventRegistrations(userId: string): Promise<EventRegistration[]> {
    return db.select().from(eventRegistrations).where(eq(eventRegistrations.userId, userId));
  }

  async isRegisteredForEvent(eventId: string, userId: string): Promise<boolean> {
    const [result] = await db.select().from(eventRegistrations)
      .where(and(eq(eventRegistrations.eventId, eventId), eq(eventRegistrations.userId, userId)));
    return !!result;
  }

  async getCompanies(): Promise<Company[]> {
    return db.select().from(companies);
  }

  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company;
  }

  async createCompany(company: InsertCompany): Promise<Company> {
    const [result] = await db.insert(companies).values(company).returning();
    return result;
  }

  async getJobs(limit = 50, remote?: boolean): Promise<Job[]> {
    if (remote !== undefined) {
      return db.select().from(jobs)
        .where(and(eq(jobs.isActive, true), eq(jobs.isRemote, remote)))
        .orderBy(desc(jobs.createdAt))
        .limit(limit);
    }
    return db.select().from(jobs)
      .where(eq(jobs.isActive, true))
      .orderBy(desc(jobs.createdAt))
      .limit(limit);
  }

  async getJob(id: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [result] = await db.insert(jobs).values(job).returning();
    return result;
  }

  async applyForJob(application: InsertJobApplication): Promise<JobApplication> {
    const [result] = await db.insert(jobApplications).values(application).returning();
    await db.update(jobs)
      .set({ applicationsCount: sql`${jobs.applicationsCount} + 1` })
      .where(eq(jobs.id, application.jobId));
    return result;
  }

  async getUserJobApplications(userId: string): Promise<JobApplication[]> {
    return db.select().from(jobApplications).where(eq(jobApplications.userId, userId));
  }

  async getJobApplications(jobId: string): Promise<JobApplication[]> {
    return db.select().from(jobApplications).where(eq(jobApplications.jobId, jobId));
  }

  async getConversations(userId: string): Promise<any[]> {
    const sent = await db.select().from(messages).where(eq(messages.senderId, userId));
    const received = await db.select().from(messages).where(eq(messages.receiverId, userId));
    
    const allMessages = [...sent, ...received];
    const conversationMap = new Map<string, any>();
    
    for (const msg of allMessages) {
      const otherId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      if (!conversationMap.has(otherId) || new Date(msg.createdAt!) > new Date(conversationMap.get(otherId).createdAt!)) {
        conversationMap.set(otherId, msg);
      }
    }
    
    const conversations = [];
    for (const [otherId, lastMessage] of conversationMap) {
      const otherUser = await this.getUser(otherId);
      if (otherUser) {
        const unreadCount = received.filter(m => m.senderId === otherId && !m.isRead).length;
        conversations.push({
          user: otherUser,
          lastMessage,
          unreadCount,
        });
      }
    }
    
    return conversations.sort((a, b) => 
      new Date(b.lastMessage.createdAt!).getTime() - new Date(a.lastMessage.createdAt!).getTime()
    );
  }

  async getMessages(userId: string, otherUserId: string): Promise<Message[]> {
    return db.select().from(messages)
      .where(or(
        and(eq(messages.senderId, userId), eq(messages.receiverId, otherUserId)),
        and(eq(messages.senderId, otherUserId), eq(messages.receiverId, userId))
      ))
      .orderBy(messages.createdAt);
  }

  async sendMessage(message: InsertMessage): Promise<Message> {
    const [result] = await db.insert(messages).values(message).returning();
    return result;
  }

  async markMessagesAsRead(userId: string, otherUserId: string): Promise<void> {
    await db.update(messages)
      .set({ isRead: true })
      .where(and(eq(messages.senderId, otherUserId), eq(messages.receiverId, userId)));
  }

  async getNotifications(userId: string): Promise<Notification[]> {
    return db.select().from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async createNotification(notification: InsertNotification): Promise<Notification> {
    const [result] = await db.insert(notifications).values(notification).returning();
    return result;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, id));
  }

  async markAllNotificationsAsRead(userId: string): Promise<void> {
    await db.update(notifications).set({ isRead: true }).where(eq(notifications.userId, userId));
  }
}

export const storage = new DatabaseStorage();
