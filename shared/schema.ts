import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const roleEnum = pgEnum("user_role", ["user", "mentor", "recruiter", "admin"]);
export const submissionStatusEnum = pgEnum("submission_status", ["pending", "approved", "rejected", "xp_awarded"]);
export const difficultyEnum = pgEnum("difficulty", ["beginner", "intermediate", "advanced", "expert"]);
export const internshipStatusEnum = pgEnum("internship_status", ["active", "completed", "paused"]);

export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  avatarUrl: text("avatar_url"),
  bio: text("bio"),
  role: roleEnum("role").default("user").notNull(),
  xpTotal: integer("xp_total").default(0).notNull(),
  level: integer("level").default(1).notNull(),
  streakCount: integer("streak_count").default(0).notNull(),
  interests: jsonb("interests").$type<string[]>().default([]),
  skills: jsonb("skills").$type<string[]>().default([]),
  lastActiveAt: timestamp("last_active_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  followers: many(followers, { relationName: "following" }),
  following: many(followers, { relationName: "followers" }),
  xpEvents: many(xpEvents),
  challengeSubmissions: many(challengeSubmissions),
  reviews: many(reviews),
  internshipEnrollments: many(internshipEnrollments),
  communityPosts: many(communityPosts),
  discussionThreads: many(discussionThreads),
  discussionReplies: many(discussionReplies),
  eventRegistrations: many(eventRegistrations),
  jobApplications: many(jobApplications),
  sentMessages: many(messages, { relationName: "sender" }),
  receivedMessages: many(messages, { relationName: "receiver" }),
  notifications: many(notifications),
}));

export const followers = pgTable("followers", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  followerId: varchar("follower_id", { length: 36 }).notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const followersRelations = relations(followers, ({ one }) => ({
  user: one(users, { fields: [followers.userId], references: [users.id], relationName: "following" }),
  follower: one(users, { fields: [followers.followerId], references: [users.id], relationName: "followers" }),
}));

export const xpEvents = pgTable("xp_events", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  sourceType: text("source_type").notNull(),
  sourceId: varchar("source_id", { length: 36 }),
  xpAmount: integer("xp_amount").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const xpEventsRelations = relations(xpEvents, ({ one }) => ({
  user: one(users, { fields: [xpEvents.userId], references: [users.id] }),
}));

export const challenges = pgTable("challenges", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  difficulty: difficultyEnum("difficulty").notNull(),
  xpReward: integer("xp_reward").notNull(),
  category: text("category").notNull(),
  tags: jsonb("tags").$type<string[]>().default([]),
  thumbnailUrl: text("thumbnail_url"),
  instructions: text("instructions").notNull(),
  requirements: jsonb("requirements").$type<string[]>().default([]),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const challengesRelations = relations(challenges, ({ many }) => ({
  submissions: many(challengeSubmissions),
}));

export const challengeSubmissions = pgTable("challenge_submissions", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  challengeId: varchar("challenge_id", { length: 36 }).notNull().references(() => challenges.id),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  content: text("content").notNull(),
  fileUrls: jsonb("file_urls").$type<string[]>().default([]),
  status: submissionStatusEnum("status").default("pending").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const challengeSubmissionsRelations = relations(challengeSubmissions, ({ one, many }) => ({
  challenge: one(challenges, { fields: [challengeSubmissions.challengeId], references: [challenges.id] }),
  user: one(users, { fields: [challengeSubmissions.userId], references: [users.id] }),
  reviews: many(reviews),
}));

export const reviews = pgTable("reviews", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  submissionId: varchar("submission_id", { length: 36 }).notNull().references(() => challengeSubmissions.id),
  reviewerId: varchar("reviewer_id", { length: 36 }).notNull().references(() => users.id),
  rating: integer("rating").notNull(),
  feedback: text("feedback").notNull(),
  isMentor: boolean("is_mentor").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviewsRelations = relations(reviews, ({ one }) => ({
  submission: one(challengeSubmissions, { fields: [reviews.submissionId], references: [challengeSubmissions.id] }),
  reviewer: one(users, { fields: [reviews.reviewerId], references: [users.id] }),
}));

export const internships = pgTable("internships", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  company: text("company").notNull(),
  isPaid: boolean("is_paid").default(false).notNull(),
  price: integer("price").default(0),
  xpRequired: integer("xp_required").default(0),
  levelRequired: integer("level_required").default(1),
  duration: integer("duration").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  skills: jsonb("skills").$type<string[]>().default([]),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const internshipsRelations = relations(internships, ({ many }) => ({
  tasks: many(internshipTasks),
  enrollments: many(internshipEnrollments),
}));

export const internshipTasks = pgTable("internship_tasks", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  internshipId: varchar("internship_id", { length: 36 }).notNull().references(() => internships.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  orderIndex: integer("order_index").notNull(),
  xpReward: integer("xp_reward").default(50).notNull(),
});

export const internshipTasksRelations = relations(internshipTasks, ({ one, many }) => ({
  internship: one(internships, { fields: [internshipTasks.internshipId], references: [internships.id] }),
  submissions: many(internshipTaskSubmissions),
}));

export const internshipEnrollments = pgTable("internship_enrollments", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  internshipId: varchar("internship_id", { length: 36 }).notNull().references(() => internships.id),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  status: internshipStatusEnum("status").default("active").notNull(),
  progress: integer("progress").default(0).notNull(),
  certificateUrl: text("certificate_url"),
  enrolledAt: timestamp("enrolled_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const internshipEnrollmentsRelations = relations(internshipEnrollments, ({ one, many }) => ({
  internship: one(internships, { fields: [internshipEnrollments.internshipId], references: [internships.id] }),
  user: one(users, { fields: [internshipEnrollments.userId], references: [users.id] }),
  taskSubmissions: many(internshipTaskSubmissions),
}));

export const internshipTaskSubmissions = pgTable("internship_task_submissions", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  taskId: varchar("task_id", { length: 36 }).notNull().references(() => internshipTasks.id),
  enrollmentId: varchar("enrollment_id", { length: 36 }).notNull().references(() => internshipEnrollments.id),
  content: text("content"),
  fileUrls: jsonb("file_urls").$type<string[]>().default([]),
  isCompleted: boolean("is_completed").default(false).notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const internshipTaskSubmissionsRelations = relations(internshipTaskSubmissions, ({ one }) => ({
  task: one(internshipTasks, { fields: [internshipTaskSubmissions.taskId], references: [internshipTasks.id] }),
  enrollment: one(internshipEnrollments, { fields: [internshipTaskSubmissions.enrollmentId], references: [internshipEnrollments.id] }),
}));

export const communityPosts = pgTable("community_posts", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  authorId: varchar("author_id", { length: 36 }).notNull().references(() => users.id),
  content: text("content").notNull(),
  imageUrls: jsonb("image_urls").$type<string[]>().default([]),
  likesCount: integer("likes_count").default(0).notNull(),
  commentsCount: integer("comments_count").default(0).notNull(),
  sharesCount: integer("shares_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const communityPostsRelations = relations(communityPosts, ({ one, many }) => ({
  author: one(users, { fields: [communityPosts.authorId], references: [users.id] }),
  comments: many(postComments),
  likes: many(postLikes),
}));

export const postComments = pgTable("post_comments", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id", { length: 36 }).notNull().references(() => communityPosts.id),
  authorId: varchar("author_id", { length: 36 }).notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const postCommentsRelations = relations(postComments, ({ one }) => ({
  post: one(communityPosts, { fields: [postComments.postId], references: [communityPosts.id] }),
  author: one(users, { fields: [postComments.authorId], references: [users.id] }),
}));

export const postLikes = pgTable("post_likes", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id", { length: 36 }).notNull().references(() => communityPosts.id),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const postLikesRelations = relations(postLikes, ({ one }) => ({
  post: one(communityPosts, { fields: [postLikes.postId], references: [communityPosts.id] }),
  user: one(users, { fields: [postLikes.userId], references: [users.id] }),
}));

export const discussionThreads = pgTable("discussion_threads", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  authorId: varchar("author_id", { length: 36 }).notNull().references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  topic: text("topic").notNull(),
  repliesCount: integer("replies_count").default(0).notNull(),
  viewsCount: integer("views_count").default(0).notNull(),
  isPinned: boolean("is_pinned").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const discussionThreadsRelations = relations(discussionThreads, ({ one, many }) => ({
  author: one(users, { fields: [discussionThreads.authorId], references: [users.id] }),
  replies: many(discussionReplies),
}));

export const discussionReplies = pgTable("discussion_replies", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  threadId: varchar("thread_id", { length: 36 }).notNull().references(() => discussionThreads.id),
  authorId: varchar("author_id", { length: 36 }).notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const discussionRepliesRelations = relations(discussionReplies, ({ one }) => ({
  thread: one(discussionThreads, { fields: [discussionReplies.threadId], references: [discussionThreads.id] }),
  author: one(users, { fields: [discussionReplies.authorId], references: [users.id] }),
}));

export const eventTypeEnum = pgEnum("event_type", ["workshop", "meetup", "ama", "hackathon"]);

export const events = pgTable("events", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  hostId: varchar("host_id", { length: 36 }).references(() => users.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  eventType: eventTypeEnum("event_type").default("workshop").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  location: text("location"),
  isVirtual: boolean("is_virtual").default(true).notNull(),
  meetingUrl: text("meeting_url"),
  thumbnailUrl: text("thumbnail_url"),
  attendeesCount: integer("attendees_count").default(0).notNull(),
  maxAttendees: integer("max_attendees"),
  xpReward: integer("xp_reward").default(100),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const eventsRelations = relations(events, ({ many }) => ({
  registrations: many(eventRegistrations),
}));

export const eventRegistrations = pgTable("event_registrations", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id", { length: 36 }).notNull().references(() => events.id),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  registeredAt: timestamp("registered_at").defaultNow().notNull(),
});

export const eventRegistrationsRelations = relations(eventRegistrations, ({ one }) => ({
  event: one(events, { fields: [eventRegistrations.eventId], references: [events.id] }),
  user: one(users, { fields: [eventRegistrations.userId], references: [users.id] }),
}));

export const companies = pgTable("companies", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  logoUrl: text("logo_url"),
  bannerUrl: text("banner_url"),
  website: text("website"),
  industry: text("industry"),
  size: text("size"),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const companiesRelations = relations(companies, ({ many }) => ({
  jobs: many(jobs),
}));

export const jobs = pgTable("jobs", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  companyId: varchar("company_id", { length: 36 }).notNull().references(() => companies.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  requirements: jsonb("requirements").$type<string[]>().default([]),
  skills: jsonb("skills").$type<string[]>().default([]),
  location: text("location"),
  isRemote: boolean("is_remote").default(false).notNull(),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  xpRequired: integer("xp_required").default(0),
  levelRequired: integer("level_required").default(1),
  applicationsCount: integer("applications_count").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const jobsRelations = relations(jobs, ({ one, many }) => ({
  company: one(companies, { fields: [jobs.companyId], references: [companies.id] }),
  applications: many(jobApplications),
}));

export const jobApplications = pgTable("job_applications", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id", { length: 36 }).notNull().references(() => jobs.id),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  coverLetter: text("cover_letter"),
  resumeUrl: text("resume_url"),
  status: text("status").default("pending").notNull(),
  appliedAt: timestamp("applied_at").defaultNow().notNull(),
});

export const jobApplicationsRelations = relations(jobApplications, ({ one }) => ({
  job: one(jobs, { fields: [jobApplications.jobId], references: [jobs.id] }),
  user: one(users, { fields: [jobApplications.userId], references: [users.id] }),
}));

export const messages = pgTable("messages", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id", { length: 36 }).notNull().references(() => users.id),
  receiverId: varchar("receiver_id", { length: 36 }).notNull().references(() => users.id),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, { fields: [messages.senderId], references: [users.id], relationName: "sender" }),
  receiver: one(users, { fields: [messages.receiverId], references: [users.id], relationName: "receiver" }),
}));

export const notifications = pgTable("notifications", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id", { length: 36 }).notNull().references(() => users.id),
  type: text("type").notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  link: text("link"),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
}));

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, lastActiveAt: true });
export const insertChallengeSchema = createInsertSchema(challenges).omit({ id: true, createdAt: true });
export const insertChallengeSubmissionSchema = createInsertSchema(challengeSubmissions).omit({ id: true, submittedAt: true });
export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });
export const insertInternshipSchema = createInsertSchema(internships).omit({ id: true, createdAt: true });
export const insertInternshipTaskSchema = createInsertSchema(internshipTasks).omit({ id: true });
export const insertInternshipEnrollmentSchema = createInsertSchema(internshipEnrollments).omit({ id: true, enrolledAt: true, completedAt: true });
export const insertCommunityPostSchema = createInsertSchema(communityPosts).omit({ id: true, createdAt: true, likesCount: true, commentsCount: true, sharesCount: true });
export const insertPostCommentSchema = createInsertSchema(postComments).omit({ id: true, createdAt: true });
export const insertDiscussionThreadSchema = createInsertSchema(discussionThreads).omit({ id: true, createdAt: true, repliesCount: true, viewsCount: true });
export const insertDiscussionReplySchema = createInsertSchema(discussionReplies).omit({ id: true, createdAt: true });
export const insertEventSchema = createInsertSchema(events).omit({ id: true, createdAt: true, registrationsCount: true });
export const insertEventRegistrationSchema = createInsertSchema(eventRegistrations).omit({ id: true, registeredAt: true });
export const insertCompanySchema = createInsertSchema(companies).omit({ id: true, createdAt: true });
export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, createdAt: true, applicationsCount: true });
export const insertJobApplicationSchema = createInsertSchema(jobApplications).omit({ id: true, appliedAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true, isRead: true });
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true, isRead: true });
export const insertFollowerSchema = createInsertSchema(followers).omit({ id: true, createdAt: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type Challenge = typeof challenges.$inferSelect;
export type InsertChallengeSubmission = z.infer<typeof insertChallengeSubmissionSchema>;
export type ChallengeSubmission = typeof challengeSubmissions.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertInternship = z.infer<typeof insertInternshipSchema>;
export type Internship = typeof internships.$inferSelect;
export type InsertInternshipTask = z.infer<typeof insertInternshipTaskSchema>;
export type InternshipTask = typeof internshipTasks.$inferSelect;
export type InsertInternshipEnrollment = z.infer<typeof insertInternshipEnrollmentSchema>;
export type InternshipEnrollment = typeof internshipEnrollments.$inferSelect;
export type InsertCommunityPost = z.infer<typeof insertCommunityPostSchema>;
export type CommunityPost = typeof communityPosts.$inferSelect;
export type InsertPostComment = z.infer<typeof insertPostCommentSchema>;
export type PostComment = typeof postComments.$inferSelect;
export type InsertDiscussionThread = z.infer<typeof insertDiscussionThreadSchema>;
export type DiscussionThread = typeof discussionThreads.$inferSelect;
export type InsertDiscussionReply = z.infer<typeof insertDiscussionReplySchema>;
export type DiscussionReply = typeof discussionReplies.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEventRegistration = z.infer<typeof insertEventRegistrationSchema>;
export type EventRegistration = typeof eventRegistrations.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Company = typeof companies.$inferSelect;
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;
export type InsertJobApplication = z.infer<typeof insertJobApplicationSchema>;
export type JobApplication = typeof jobApplications.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
export type InsertFollower = z.infer<typeof insertFollowerSchema>;
export type Follower = typeof followers.$inferSelect;
