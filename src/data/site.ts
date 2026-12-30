/**
 * All approved copy for the site. Only the three verified statistics
 * (STATS below) may carry numbers beyond dates, lesson counts and citations.
 */

export const STATS = [
  { value: "2", label: "independent retail stores carry my products" },
  { value: "50", label: "Math Compass lessons across 10 learning tracks" },
  { value: "6", label: "Claude Academy courses completed, with 4 completion badges" },
] as const;

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/education", label: "Education" },
  { href: "/interests", label: "Interests" },
  { href: "/library", label: "Library" },
] as const;

export const TERM_SHEET = [
  { label: "Focus", summary: "Finance, commercial real estate, business, technology and entrepreneurship." },
  { label: "Education", summary: "Liberty University, in progress. Tennessee State University New Farmer Academy, graduate." },
  { label: "Entrepreneurship", summary: "Chef King's Table, May 2020 to present, in Scotts Hill, Tennessee." },
  { label: "Technology projects", summary: "Math Compass, an adaptive math platform. Daybook, a personal productivity workspace." },
  { label: "Real estate training", summary: "Project Destined: Level I completed, covering market and property analysis." },
  { label: "Credentials", summary: "Six Claude Academy courses completed, four with completion badges." },
  { label: "Career objective", summary: "A career in global real estate and private equity, combining entrepreneurship with an international perspective." },
  { label: "Languages", summary: "Spanish, introductory study." },
] as const;

export const RIGHT_NOW = [
  "Continuing my education at Liberty University, including dual-enrollment and paralegal studies.",
  "Commercial real estate training with Project Destined: Level I completed; Level II valuation scheduled for January 15, 2027.",
  "Four Claude Academy completion badges, issued December 29–30, 2026.",
] as const;

export const SHAPED_ME = [
  {
    title: "Building a product from the ground up",
    body: "Growing peppers, developing products and getting my Cowboy Candy into two independently owned retail stores at Chef King's Table taught me more about business than a textbook alone could. It taught me persistence, relationship-building and learning from mistakes.",
  },
  {
    title: "Patience and empathy, in practice",
    body: "Supporting adults with developmental disabilities through adaptive recreation and informal support taught me the importance of patience, empathy and making opportunities accessible to others.",
  },
  {
    title: "Technology that solves real problems",
    body: "As a Gold Star child, I moved often and changed schools frequently. Those changes left gaps in my learning, which led me to create Math Compass. Daybook began with my own wish to be more disciplined and organized. Both reflect my belief that technology should solve real problems.",
  },
] as const;

export type Milestone = {
  label: string;
  level: number;
  title: string;
  meta: string;
  role: string;
  body: string;
  points: readonly string[];
};

export const MILESTONES: readonly Milestone[] = [
  {
    label: "2020",
    level: 0.12,
    title: "Chef King's Table",
    meta: "May 2020 – present · Scotts Hill, TN",
    role: "Farm-to-Table Entrepreneur / Value-Added Agricultural Producer",
    body: "Seed-to-shelf production: growing and harvesting jalapeños, developing Cowboy Candy and a specialty caramel sauce, and managing recipes, packaging, quality control, branding, pricing, marketing and farmers-market sales.",
    points: [
      "Started in 2020 after growing peppers and developing products.",
      "Approached independent store owners and earned product placement in two independently owned retail stores. I do not own these stores.",
      "Learned persistence, relationship-building and how to learn from mistakes.",
    ],
  },
  {
    label: "~3 yrs",
    level: 0.26,
    title: "Informal support experience",
    meta: "About three years · Side jobs and personal experience",
    role: "Informal support, not formal employment",
    body: "Approximately three years of informal support, gained through side jobs and personal experience.",
    points: ["Taught me patience and empathy, which I later brought into adaptive recreation work."],
  },
  {
    label: "TSU",
    level: 0.36,
    title: "Tennessee State University New Farmer Academy",
    meta: "Graduate · Tennessee State University",
    role: "Youngest participant to complete the program",
    body: "Graduate of the New Farmer Academy at Tennessee State University, completed as the program's youngest participant.",
    points: ["Youngest participant to complete the program."],
  },
  {
    label: "2025",
    level: 0.52,
    title: "Nashville Parks and Recreation",
    meta: "May to August 2025 · Formal employment",
    role: "Adaptive Recreation Program Assistant, Nashville, TN",
    body: "Served as an Adaptive Recreation Program Assistant, supporting adults with developmental disabilities across aquatic and community programming.",
    points: [
      "Taught rules, demonstrated activities and adapted hands-on assistance.",
      "Supervised pool and community events with safety and inclusion first.",
      "Resolved interpersonal conflicts calmly and encouraged full participation.",
    ],
  },
  {
    label: "CRE & AI",
    level: 0.7,
    title: "Commercial real estate and AI-assisted building",
    meta: "Project Destined · AI-assisted development",
    role: "Commercial real estate training",
    body: "Commercial real estate training through Project Destined, alongside building my own products with AI-assisted development.",
    points: [
      "Level I completed: market and property analysis.",
      "Level II valuation scheduled for January 15, 2027. Not yet completed.",
      "Created Math Compass, an AI-assisted math site, and Daybook, a personal productivity workspace.",
    ],
  },
  {
    label: "Now",
    level: 0.86,
    title: "Continuing my education",
    meta: "Current · 2026",
    role: "Liberty University",
    body: "Pursuing education through Liberty, including dual-enrollment and paralegal studies, while developing my knowledge of commercial real estate, investment and artificial intelligence.",
    points: [
      "Four Claude Academy completion badges, issued December 29–30, 2026.",
      "Upcoming: Level II valuation on January 15, 2027, and a Claude workshop.",
    ],
  },
];

export type Badge = {
  /** Course name, exactly as printed on the badge PDF. */
  name: string;
  provider: string;
  /** Estimated time to complete the course. */
  duration: string;
  /** Issue date printed on the badge PDF. */
  issued: string;
  /** Verification link printed on the badge PDF. */
  verifyUrl: string;
};

// Names, issue dates and verification links are read from the four badge PDFs.
// Durations: the "Building effective human-agent teams (beta)" page on
// academy.claude.com lists 5 lessons and 45 min. The other three durations come
// from a third-party course catalogue that cites the Claude Academy course pages.
export const CLAUDE_BADGES: readonly Badge[] = [
  {
    name: "AI Fluency: Framework and foundations",
    provider: "Anthropic, through Claude Academy",
    duration: "About 4 hours",
    issued: "Badge issued December 29, 2026",
    verifyUrl: "https://academy.claude.com/verify/0178c37718dbf2dbe33f44c022ad06e9",
  },
  {
    name: "Claude 101",
    provider: "Anthropic, through Claude Academy",
    duration: "About 2.5 hours",
    issued: "Badge issued December 30, 2026",
    verifyUrl: "https://academy.claude.com/verify/e979f27e72d75d89aff36fddecf4f98f",
  },
  {
    name: "Claude Code 101",
    provider: "Anthropic, through Claude Academy",
    duration: "About 1.5 hours",
    issued: "Badge issued December 30, 2026",
    verifyUrl: "https://academy.claude.com/verify/fc6454c287c3b3faaf49ee6a03fdb82e",
  },
  {
    name: "Building effective human-agent teams (beta)",
    provider: "Anthropic, through Claude Academy",
    duration: "5 lessons, 45 minutes",
    issued: "Badge issued December 30, 2026",
    verifyUrl: "https://academy.claude.com/verify/c4ba2ef1d10eb1f247cfb7ad4180221f",
  },
];

/** Completed Claude Academy courses with no badge or verification link provided. */
export const CLAUDE_COURSES_NO_BADGE = [
  { name: "Introduction to subagents" },
  { name: "Introduction to agent skills" },
] as const;

export type Project = {
  slug: "math-compass" | "daybook";
  name: string;
  kicker: string;
  summary: string;
  url: string;
  origin: string;
  problem: string;
  solution: string;
  features: readonly string[];
  tech: readonly string[];
  skills: readonly string[];
  tracks?: readonly string[];
  notice?: string;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "math-compass",
    name: "Math Compass",
    kicker: "Educational technology · Live",
    summary:
      "An adaptive math platform with 50 lessons across 10 tracks, practice and mastery tests, formula tools, and an AI coach for step-by-step help.",
    url: "", // filled from config at render time
    origin:
      "Growing up as a Gold Star child in a military family, I experienced firsthand how frequent moves and changes in educational environments could create gaps in my learning. Mathematics was one of the subjects where those gaps became especially noticeable.",
    problem:
      "Students who move often or change schools can miss foundations, and those gaps compound. Mathematics makes them especially visible.",
    solution:
      "I created Math Compass so students can learn at their own pace, wherever they live, whatever their educational background and whatever their previous experience with mathematics. An adaptive diagnostic shows where to begin, and lessons, practice, tests and mastery checks build confidence step by step, so students progress without feeling left behind. The core lessons are free.",
    features: [
      "Adaptive diagnostic checkup that records right, wrong and skipped answers and recommends where to start.",
      "Lessons with core ideas, written guides, custom diagrams and worked examples with step-by-step solutions.",
      "Practice, lesson tests and unit mastery quizzes, with in-progress attempts saved.",
      "Daily warm-up, timed practice sprint and times-tables trainer.",
      "A mistakes review queue for focused retries on missed questions.",
      "Printable worksheets, and completion certificates with unique codes.",
      "Progress tracking: mastery stats, study calendar, streaks, weekly goals, bookmarks and per-skill notes, with JSON backup and restore.",
      "A formula library with interactive calculators, plus a memorize deck.",
      "Visual labs: fraction bar comparator and number line explorer, plus a unit converter, calculator, scratchpad and focus timer.",
      "AI coach with streaming text help, read-aloud replies and voice input.",
    ],
    tech: [
      "React 19, TypeScript, Vite 8 and Tailwind CSS v4 for the front end.",
      "Firebase Auth and Cloud Firestore for optional sign-in and cross-device sync. Learning works offline with local storage, and local and cloud progress merge automatically.",
      "Offline-capable progressive web app with Workbox: installable on iPhone, Android and desktop, with a cached app shell.",
      "Server-side AI routes keep provider credentials on the server, away from the browser. Coach replies stream as they are generated, and voice input and read-aloud run through the same server layer.",
      "Unit tests covering math utilities, validation and converters.",
    ],
    skills: [
      "Educational product design",
      "React and TypeScript",
      "Firebase",
      "Serverless API design",
      "Progressive web apps",
      "AI integration",
      "Curriculum writing",
    ],
    tracks: [
      "Number sense",
      "Fractions, decimals & percents",
      "Pre-algebra, ratios & proportions",
      "Algebra I",
      "Geometry",
      "Algebra II",
      "Trigonometry & precalculus",
      "Probability & statistics",
      "Calculus",
      "Linear algebra & discrete math",
    ],
  },
  {
    slug: "daybook",
    name: "Daybook",
    kicker: "Personal productivity · Preview",
    summary:
      "An integrated daily workspace for schedules, habits, goals and life admin, with a personal assistant that proposes changes and waits for your approval.",
    url: "",
    origin:
      "I created Daybook because I felt I was falling behind with my personal schedule. I wanted to become more disciplined about fitness, skincare, personal care and waking up at a consistent time, even during summer when my routine was less structured.",
    problem:
      "Responsibilities, habits and goals were spread across several separate applications, which made it harder to stay accountable to them.",
    solution:
      "Rather than relying on several apps, I built one private, installable workspace that brings the day together. It was designed to help others create routines that work for their own lives, and its personal assistant helps plan the day while you stay in control of every change.",
    features: [
      "Today dashboard: live date and progress, a daily briefing with spoken playback, Top 3 priorities, tasks, deadlines and habits.",
      "Intelligent Personal Assistant: chat grounded in your own data, with voice input, photo and screenshot analysis. The planner proposes schedule changes, and nothing changes until you approve.",
      "Focus command center: customizable tabs for applications, a learning hub, a focus timer, a study log and goals.",
      "Calendar: day, week and month views with conflict detection and optional Google Calendar sync.",
      "Life hub: finance, contacts and follow-ups, and a private document reference vault.",
      "Content planner: list, calendar, checklist and tracker views for ideas, filming dates and posting targets.",
      "Fitness, skincare, hydration and routines, each optional and configurable.",
      "Progress and weekly review: charts, a habit manager and an AI-generated weekly reflection.",
      "Quick capture: type or dictate a thought, and the assistant sorts it into tasks, events, expenses, contacts, learning items, applications or notes.",
      "Private accounts, first-time onboarding, a mobile-friendly installable PWA, and per-user settings.",
    ],
    tech: [
      "React, Vite and Tailwind CSS for the front end, installable as a progressive web app.",
      "Firebase Auth and Firestore for private accounts and per-user cloud sync. Each user's data stays isolated.",
      "Server-side API endpoints, deployed serverless, power the assistant for chat, vision, planning, weekly review and quick capture.",
      "Planned, not yet shipped: multi-model support for Claude, OpenAI, Gemini and a custom endpoint.",
    ],
    skills: [
      "Product design for individual routines",
      "Full-stack development",
      "Authentication and data privacy",
      "AI assistant design with approval steps",
      "Progressive web apps",
    ],
    notice: "Preview, sign-in required until the permanent deployment is ready.",
  },
];

export type Paper = {
  slug: "ralph-lauren" | "no-music-is-inferior";
  kicker: string;
  title: string;
  summary: string;
  findings: readonly string[];
  note: string;
  playlist?: boolean;
};

export const PAPERS: readonly Paper[] = [
  {
    slug: "ralph-lauren",
    kicker: "Finance · December 29, 2026",
    title: "Ralph Lauren: history, family, leadership and counterfeits",
    summary:
      "A finance-minded look at how the company grew from a tie line in 1967 into a public company that the founder's family still shapes, how it fights counterfeits, and how the Polo name has been contested in court.",
    findings: [
      "Most voting power sits with the founder's family through Class B shares, according to the 2025 proxy statement.",
      "Leadership pairs the founder, now executive chairman and chief creative officer, with an outside CEO.",
      "Counterfeit enforcement cases in Italy, China and the United States, and a long dispute over the Polo name in South Africa.",
    ],
    note:
      "Sources include company filings, court reports, trade press and Wikipedia. Company-published material shows one side, and the paper says so.",
  },
  {
    slug: "no-music-is-inferior",
    kicker: "Culture · December 29, 2026",
    title: "No Music Is Inferior: Taste, Difference, and Belonging in Music",
    summary:
      "An argument that rankings of music usually say more about social position than about musical quality, supported by research on musical preference and a cross-cultural study of song.",
    findings: [
      "Research links music preferences to personality, and finds music in every society studied.",
      "The paper draws on “Instagram note’s songs,” a Spotify playlist gathered over several months from notes posted by friends and accounts I follow. It is offered as an illustration, not proof.",
      "It also names the limits of a non-random sample, and what evidence would change its conclusion.",
    ],
    note: "",
    playlist: true,
  },
];

export const LIBRARY = [
  {
    paper: "No Music Is Inferior",
    sources: [
      "Benson, E. S. “You Are What You Listen To.” Monitor on Psychology, vol. 34, no. 7, July 2003. apa.org/monitor/julaug03/listen",
      "Bourdieu, Pierre. Distinction. Cited for the idea that taste can signal social position.",
      "Lonsdale, Adam J., and Adrian C. North. “Why Do We Listen to Music? A Uses and Gratifications Analysis.” British Journal of Psychology, vol. 102, no. 1, 2011. doi.org/10.1348/000712610X506831",
      "Mehr, Samuel A., et al. “Universality and Diversity in Human Song.” Science, vol. 366, no. 6468, 2019. doi.org/10.1126/science.aax0868",
      "Rentfrow, Peter J., et al. “The Structure of Musical Preferences: A Five-Factor Model.” Journal of Personality and Social Psychology, 2011.",
      "Rentfrow, Peter J., and Samuel D. Gosling. “The Do Re Mi’s of Everyday Life.” Journal of Personality and Social Psychology, vol. 84, no. 6, 2003. doi.org/10.1037/0022-3514.84.6.1236",
      "Scallon, Patrick. “Instagram note’s songs.” Spotify playlist.",
    ],
  },
  {
    paper: "Ralph Lauren",
    sources: [
      "Ralph Lauren Corporation. 2025 proxy statement. SEC filing covering ownership, board and revenue.",
      "Ralph Lauren Corporation. Corporate governance page and Patrice Louvet profile. Current leadership and CEO background.",
      "Ralph Lauren Corporation. “Protecting Our Brands.” Anti-counterfeiting policy.",
      "Ralph Lauren Corporation. News releases on counterfeit cases in China, April and September 2018.",
      "Complex. “It (Legally) Ain’t Ralph, Tho.” August 2014.",
      "The Fashion Law. “Polo: Inside the 50-Year Conflict.” December 2025.",
      "Wikipedia. “Ralph Lauren.” Biography and company history.",
    ],
  },
] as const;
