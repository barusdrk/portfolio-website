import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "ai-email-reply-assistant",
    title: "AI Email Reply Assistant",
    shortDescription:
      "Automate customer email workflows with context-aware AI drafts and human review.",
    description:
      "A full-stack B2B customer-support automation platform that connects email providers, generates context-aware replies, and routes messages through confidence, policy, approval, and escalation workflows.",
    problem:
      "Customer-support teams spend significant time answering repetitive messages, while sensitive requests require careful review and consistent policy enforcement.",
    solution:
      "The platform combines email history, customer context, a knowledge base, AI-generated drafts, confidence scoring, policy checks, and human-in-the-loop workflows to determine the appropriate next action.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI",
      "Groq",
      "Gmail API",
      "Microsoft Outlook",
    ],
    features: [
      "Gmail and Outlook integration",
      "Inbox synchronization and email-thread context",
      "AI-generated customer replies",
      "Knowledge-base context",
      "Confidence scoring and policy checks",
      "Human approval and escalation workflows",
      "Automatic actions with safeguards",
      "Draft management and audit logging",
      "Duplicate-prevention and send-protection safeguards",
      "Automated backend tests",
    ],
    categories: ["AI", "Productivity", "Full Stack"],
    githubUrl: "https://github.com/barusdrk/ai-email-reply-assistant",
    liveUrl: "https://ai-email-reply-assistant-client.vercel.app/login",
    architecture: [
      "React + TypeScript Client",
      "Express REST API",
      "Email Provider Integrations",
      "AI Reply and Context Services",
      "Policy and Confidence Evaluation",
      "Approval / Escalation Workflow",
      "MongoDB Persistence",
    ],
  },
  {
    id: "project-management-app",
    title: "Project Management App",
    shortDescription:
      "Manage projects and tasks with authentication, status tracking, search, and dashboards.",
    description:
      "A full-stack project and task management application with authenticated user accounts, project-specific tasks, dashboard statistics, and a responsive interface.",
    problem:
      "Small teams and individuals need a straightforward way to organize projects, track task progress, and keep work scoped to the correct account.",
    solution:
      "The application provides authenticated project and task management, status updates, due dates, search, filtering, pagination, and user-scoped data access.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    features: [
      "User registration and authentication",
      "JWT-protected routes and API endpoints",
      "Project creation and management",
      "Task creation, editing, and deletion",
      "To Do, In Progress, and Completed statuses",
      "Task due-date validation",
      "Search, filtering, and pagination",
      "Project and task dashboard statistics",
      "User-scoped data access",
      "Responsive interface and dark mode",
    ],
    categories: ["Full Stack", "Productivity"],
    githubUrl: "https://github.com/barusdrk/project-management-app",
    liveUrl: "https://project-management-app-teal-seven.vercel.app/login",
    architecture: [
      "React + TypeScript Client",
      "Express REST API",
      "JWT Authentication",
      "Project and Task Services",
      "MongoDB + Mongoose",
      "Vercel / Render Deployment",
    ],
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    shortDescription:
      "Compare resumes with job requirements and generate targeted career documents.",
    description:
      "A full-stack application that analyzes uploaded resumes against target roles or job descriptions, identifies skill and keyword gaps, and generates tailored career content.",
    problem:
      "Job seekers may struggle to identify how well their experience matches a role and which parts of their resume need improvement.",
    solution:
      "The application extracts resume content from common document formats, evaluates it against job requirements, and produces structured feedback and supporting career documents.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI API",
    ],
    features: [
      "PDF, DOCX, and TXT resume uploads",
      "Resume and job-description comparison",
      "Resume match and ATS-oriented scores",
      "Missing skills and keyword detection",
      "Personalized improvement suggestions",
      "AI-assisted resume rewriting",
      "Tailored cover-letter generation",
      "Interview-question generation",
      "JWT authentication",
    ],
    categories: ["AI", "Career", "Full Stack"],
    githubUrl: "https://github.com/barusdrk/ai-resume-analyzer",
    liveUrl: "https://ai-resume-analyzer-nine-gray.vercel.app",
    architecture: [
      "React + TypeScript Client",
      "Express REST API",
      "Resume File Processing",
      "Analysis and AI Services",
      "MongoDB Persistence",
    ],
  },
  {
    id: "questle",
    title: "Questle — Word Guessing Game",
    shortDescription:
      "A collaborative Wordle-inspired game built during Chingu Voyage 61.",
    description:
      "A browser-based word guessing game developed collaboratively by Chingu Voyage 61 Tier 2 Team 21. My contributions focused on keyboard interaction, guess handling, validation, answer selection, and letter evaluation.",
    problem:
      "The game needed reliable input handling and accurate feedback for guesses, including cases where the answer or guess contains repeated letters.",
    solution:
      "I contributed to the keyboard and game logic, including a repeated-letter evaluation fix that accounts for exact matches before checking remaining letter occurrences.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Git",
      "GitHub",
      "Collaborative Development",
    ],
    features: [
      "Word guessing gameplay",
      "Keyboard interaction",
      "Physical keyboard input",
      "Guess validation",
      "Random answer selection",
      "Letter-by-letter guess evaluation",
      "Correct handling of repeated letters",
      "Collaborative GitHub pull-request workflow",
    ],
    categories: ["Full Stack", "Collaborative"],
    githubUrl: "https://github.com/chingu-voyages/V61-tier2-team-21",
    liveUrl: "https://questle.netlify.app",
    architecture: [
      "React User Interface",
      "Keyboard Input",
      "Guess Validation",
      "Answer Selection",
      "Letter Evaluation",
      "Game Board Feedback",
    ],
  },
  {
    id: "ai-text-summarizer",
    title: "AI Text Summarizer",
    shortDescription:
      "Turn long text and documents into concise summaries and useful takeaways.",
    description:
      "An AI-powered application for processing text and documents, generating summaries, extracting keywords, and identifying action items.",
    problem:
      "Reviewing lengthy documents manually can make it difficult to identify the most important information quickly.",
    solution:
      "The application processes submitted text and supported documents and uses AI to return concise summaries and structured takeaways.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI API",
    ],
    features: [
      "AI text summarization",
      "Multiple summary lengths",
      "Action-item extraction",
      "Keyword extraction",
      "Reading-time information",
      "PDF, DOCX, and TXT support",
      "Authentication",
      "Saved history",
    ],
    categories: ["AI", "Document AI", "Productivity", "Full Stack"],
    githubUrl: "https://github.com/barusdrk/ai-text-summarizer",
    architecture: [
      "React Client",
      "Express API",
      "Document Processing",
      "AI Summarization Service",
      "MongoDB",
    ],
  },
  {
    id: "ai-meeting-notes-generator",
    title: "AI Meeting Notes Generator",
    shortDescription:
      "Convert meeting transcripts into structured summaries, decisions, and action items.",
    description:
      "An AI productivity application designed to transform meeting transcripts into organized notes, decisions, assigned tasks, and follow-up actions.",
    problem:
      "Manually reviewing meeting transcripts and identifying decisions and follow-up work can be time-consuming.",
    solution:
      "The application processes transcript content and generates structured meeting information that is easier to review and act on.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI API",
    ],
    features: [
      "Meeting summaries",
      "Decision extraction",
      "Action-item extraction",
      "Assigned tasks",
      "Structured AI output",
      "Long-transcript processing",
      "TXT, DOCX, and PDF support",
    ],
    categories: ["AI", "Document AI", "Productivity", "Full Stack"],
    githubUrl: "https://github.com/barusdrk/ai-meeting-notes-generator",
    architecture: [
      "Transcript Input",
      "Text Extraction",
      "AI Processing",
      "Structured Output",
      "MongoDB Persistence",
    ],
  },
];
