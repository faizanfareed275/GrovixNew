import { db } from "./db";
import { challenges, internships, internshipTasks, events, companies, jobs, users } from "@shared/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");
  
  const existingChallenges = await db.select().from(challenges).limit(1);
  if (existingChallenges.length > 0) {
    console.log("Database already seeded. Skipping...");
    return;
  }

  const hashedPassword = await bcrypt.hash("password123", 10);
  const [adminUser] = await db.insert(users).values({
    username: "admin",
    email: "admin@skillforge.dev",
    password: hashedPassword,
    name: "Admin User",
    role: "admin",
    xpTotal: 50000,
    level: 25,
    streakCount: 100,
    bio: "Platform administrator",
  }).returning();

  const [mentorUser] = await db.insert(users).values({
    username: "mentor_sarah",
    email: "sarah@skillforge.dev",
    password: hashedPassword,
    name: "Sarah Chen",
    role: "mentor",
    xpTotal: 35000,
    level: 18,
    streakCount: 65,
    bio: "Senior developer and mentor",
    skills: ["React", "TypeScript", "Node.js"],
  }).returning();

  await db.insert(challenges).values([
    {
      title: "Build a React Todo App",
      description: "Create a fully functional todo application with React, including add, delete, and mark complete features.",
      difficulty: "beginner",
      xpReward: 100,
      category: "Frontend",
      tags: ["React", "JavaScript", "CSS"],
      instructions: "Build a todo app with the ability to add, delete, and toggle completion of tasks.",
      requirements: ["Add task functionality", "Delete task functionality", "Toggle completion", "Persistent state"],
      isActive: true,
    },
    {
      title: "REST API with Express",
      description: "Build a RESTful API using Express.js with proper error handling and validation.",
      difficulty: "intermediate",
      xpReward: 200,
      category: "Backend",
      tags: ["Node.js", "Express", "REST API"],
      instructions: "Create a REST API with CRUD operations for a resource of your choice.",
      requirements: ["GET, POST, PUT, DELETE endpoints", "Input validation", "Error handling", "Proper status codes"],
      isActive: true,
    },
    {
      title: "Full-Stack Authentication System",
      description: "Implement a complete authentication system with JWT, refresh tokens, and role-based access.",
      difficulty: "advanced",
      xpReward: 350,
      category: "Fullstack",
      tags: ["JWT", "Authentication", "Security"],
      instructions: "Build a secure authentication system with login, registration, and protected routes.",
      requirements: ["JWT implementation", "Refresh tokens", "Password hashing", "Role-based access"],
      isActive: true,
    },
    {
      title: "Docker & CI/CD Pipeline",
      description: "Containerize an application and set up a complete CI/CD pipeline with GitHub Actions.",
      difficulty: "expert",
      xpReward: 500,
      category: "DevOps",
      tags: ["Docker", "CI/CD", "GitHub Actions"],
      instructions: "Create a Dockerfile and GitHub Actions workflow for automated testing and deployment.",
      requirements: ["Multi-stage Docker build", "GitHub Actions workflow", "Automated tests", "Deployment strategy"],
      isActive: true,
    },
    {
      title: "React Native Mobile App",
      description: "Build a cross-platform mobile application using React Native with navigation and state management.",
      difficulty: "intermediate",
      xpReward: 250,
      category: "Mobile",
      tags: ["React Native", "Mobile", "TypeScript"],
      instructions: "Create a mobile app with multiple screens and shared state.",
      requirements: ["Navigation setup", "State management", "API integration", "Responsive design"],
      isActive: true,
    },
    {
      title: "Machine Learning Model Deployment",
      description: "Train and deploy a machine learning model as a REST API using Python and FastAPI.",
      difficulty: "advanced",
      xpReward: 400,
      category: "AI/ML",
      tags: ["Python", "ML", "FastAPI"],
      instructions: "Build and deploy an ML model that can make predictions via API.",
      requirements: ["Model training", "API endpoint", "Input validation", "Model versioning"],
      isActive: true,
    },
  ]);

  const [internship1] = await db.insert(internships).values({
    title: "Frontend Development Internship",
    description: "Learn modern frontend development with React, TypeScript, and modern tooling. Build real-world projects.",
    company: "SkillForge Labs",
    isPaid: false,
    xpRequired: 500,
    levelRequired: 3,
    duration: 30,
    skills: ["React", "TypeScript", "CSS", "Git"],
    isActive: true,
  }).returning();

  await db.insert(internshipTasks).values([
    { internshipId: internship1.id, title: "Set up development environment", description: "Install Node.js, VS Code, and configure your development environment.", orderIndex: 1, xpReward: 50 },
    { internshipId: internship1.id, title: "Complete React fundamentals", description: "Learn React basics including components, props, and state.", orderIndex: 2, xpReward: 100 },
    { internshipId: internship1.id, title: "Build a portfolio project", description: "Create a personal portfolio website using React.", orderIndex: 3, xpReward: 150 },
    { internshipId: internship1.id, title: "Learn TypeScript basics", description: "Convert your React project to TypeScript.", orderIndex: 4, xpReward: 100 },
    { internshipId: internship1.id, title: "Final project submission", description: "Submit your completed portfolio for review.", orderIndex: 5, xpReward: 200 },
  ]);

  const [internship2] = await db.insert(internships).values({
    title: "Backend Engineering Internship",
    description: "Master backend development with Node.js, databases, and API design. Work on production-ready systems.",
    company: "TechCore Solutions",
    isPaid: false,
    xpRequired: 1000,
    levelRequired: 5,
    duration: 45,
    skills: ["Node.js", "PostgreSQL", "REST API", "Docker"],
    isActive: true,
  }).returning();

  await db.insert(internshipTasks).values([
    { internshipId: internship2.id, title: "Database fundamentals", description: "Learn SQL and database design principles.", orderIndex: 1, xpReward: 75 },
    { internshipId: internship2.id, title: "Build REST API", description: "Create a REST API with Express.js.", orderIndex: 2, xpReward: 125 },
    { internshipId: internship2.id, title: "Authentication & Security", description: "Implement JWT authentication and security best practices.", orderIndex: 3, xpReward: 150 },
    { internshipId: internship2.id, title: "Docker containerization", description: "Containerize your application with Docker.", orderIndex: 4, xpReward: 100 },
  ]);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  const twoWeeks = new Date();
  twoWeeks.setDate(twoWeeks.getDate() + 14);

  await db.insert(events).values([
    {
      hostId: mentorUser.id,
      title: "React Best Practices Workshop",
      description: "Learn advanced React patterns and best practices from industry experts.",
      eventType: "workshop",
      startTime: tomorrow,
      endTime: new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000),
      isVirtual: true,
      meetingUrl: "https://meet.skillforge.dev/react-workshop",
      maxAttendees: 50,
      xpReward: 75,
      isActive: true,
    },
    {
      hostId: adminUser.id,
      title: "Ask Me Anything: Career in Tech",
      description: "Open Q&A session about breaking into tech and growing your career.",
      eventType: "ama",
      startTime: nextWeek,
      endTime: new Date(nextWeek.getTime() + 1.5 * 60 * 60 * 1000),
      isVirtual: true,
      meetingUrl: "https://meet.skillforge.dev/ama-career",
      maxAttendees: 100,
      xpReward: 50,
      isActive: true,
    },
    {
      hostId: mentorUser.id,
      title: "SkillForge Hackathon 2024",
      description: "48-hour hackathon with prizes and networking opportunities.",
      eventType: "hackathon",
      startTime: twoWeeks,
      endTime: new Date(twoWeeks.getTime() + 48 * 60 * 60 * 1000),
      isVirtual: true,
      meetingUrl: "https://meet.skillforge.dev/hackathon",
      maxAttendees: 200,
      xpReward: 500,
      isActive: true,
    },
  ]);

  const [company1] = await db.insert(companies).values({
    name: "TechCorp Innovation",
    description: "Leading technology company focused on AI and machine learning solutions.",
    website: "https://techcorp.example.com",
    industry: "Technology",
    size: "500-1000",
    location: "San Francisco, CA",
  }).returning();

  const [company2] = await db.insert(companies).values({
    name: "StartupXYZ",
    description: "Fast-growing startup building the future of fintech.",
    website: "https://startupxyz.example.com",
    industry: "Fintech",
    size: "50-100",
    location: "New York, NY",
  }).returning();

  await db.insert(jobs).values([
    {
      companyId: company1.id,
      title: "Senior Frontend Developer",
      description: "Join our team to build cutting-edge user interfaces with React and TypeScript.",
      requirements: ["5+ years experience", "React expertise", "TypeScript proficiency"],
      skills: ["React", "TypeScript", "GraphQL", "CSS-in-JS"],
      location: "San Francisco, CA",
      isRemote: true,
      salaryMin: 150000,
      salaryMax: 200000,
      xpRequired: 5000,
      levelRequired: 10,
      isActive: true,
    },
    {
      companyId: company1.id,
      title: "Backend Engineer",
      description: "Build scalable backend services and APIs for our ML platform.",
      requirements: ["3+ years experience", "Python or Node.js", "Database experience"],
      skills: ["Python", "Node.js", "PostgreSQL", "Redis"],
      location: "San Francisco, CA",
      isRemote: true,
      salaryMin: 130000,
      salaryMax: 170000,
      xpRequired: 3000,
      levelRequired: 7,
      isActive: true,
    },
    {
      companyId: company2.id,
      title: "Full Stack Developer",
      description: "Work on our fintech platform from frontend to backend.",
      requirements: ["2+ years experience", "Full stack development", "Startup mindset"],
      skills: ["React", "Node.js", "PostgreSQL", "AWS"],
      location: "New York, NY",
      isRemote: false,
      salaryMin: 100000,
      salaryMax: 140000,
      xpRequired: 2000,
      levelRequired: 5,
      isActive: true,
    },
  ]);

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
