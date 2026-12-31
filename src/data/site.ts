/**
 * All approved copy for the site. Only the verified statistics (STATS below)
 * may carry numbers beyond dates, lesson counts and citations.
 */

export const STATS = [
  { value: "2", label: "independent retail stores carry my products" },
  { value: "50", label: "Math Compass lessons across 10 learning tracks" },
  { value: "8", label: "Claude Academy courses completed, with 6 completion badges" },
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
  { label: "Technology projects", summary: "Math Compass, a math learning platform. Daybook, a personal productivity workspace." },
  { label: "Real estate training", summary: "Project Destined: Level I completed, covering market and property analysis." },
  { label: "Credentials", summary: "Eight Claude Academy courses completed, six with completion badges." },
  { label: "Career objective", summary: "A career in global real estate and private equity, combining entrepreneurship with an international perspective." },
  { label: "Languages", summary: "Spanish, introductory study." },
] as const;

export const RIGHT_NOW = [
  "Continuing my education at Liberty University, including dual-enrollment and paralegal studies.",
  "Commercial real estate training with Project Destined: Level I completed; Level II valuation scheduled for January 15, 2027.",
  "Eight Claude Academy courses completed, six with completion badges.",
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
      "Eight Claude Academy courses completed, six with completion badges.",
      "Upcoming: Level II valuation on January 15, 2027, and a Claude workshop.",
    ],
  },
];

export const CLAUDE_PROVIDER = "Anthropic, through Claude Academy";

export type ClaudeCourse = {
  /** Exact course title. */
  title: string;
  /** Estimated course length as listed. This is not a record of actual study time. */
  estimatedLength: string;
  lessons: number;
  /** Material covered, shown as the skills the course teaches. */
  skills: string;
  /** Verification link printed on the badge. Omitted when no badge exists. */
  verifyUrl?: string;
  /** Badge PDF in /public, present only where the PDF was provided. */
  pdf?: string;
  /** Badge issue date as printed on the badge PDF. */
  badgeIssued?: string;
  /** Shown when the badge exists but its PDF was not provided. */
  badgeNote?: string;
};

export const CLAUDE_COURSES: readonly ClaudeCourse[] = [
  {
    title: "AI Fluency: Framework and Foundations",
    estimatedLength: "4 hours",
    lessons: 14,
    skills: "AI collaboration, prompting, delegation, evaluation and responsible AI",
    verifyUrl: "https://academy.claude.com/verify/0178c37718dbf2dbe33f44c022ad06e9",
    pdf: "/assets/credentials/claude-academy-ai-fluency.pdf",
    badgeIssued: "December 29, 2026",
  },
  {
    title: "Claude 101",
    estimatedLength: "1.5 hours",
    lessons: 9,
    skills: "Research, productivity, projects, artifacts and AI-assisted work",
    verifyUrl: "https://academy.claude.com/verify/e979f27e72d75d89aff36fddecf4f98f",
    pdf: "/assets/credentials/claude-academy-claude-101.pdf",
    badgeIssued: "December 30, 2026",
  },
  {
    title: "Claude Code 101",
    estimatedLength: "1.5 hours",
    lessons: 12,
    skills: "Coding agents, debugging, permissions, code review and development workflows",
    verifyUrl: "https://academy.claude.com/verify/fc6454c287c3b3faaf49ee6a03fdb82e",
    pdf: "/assets/credentials/claude-academy-claude-code-101.pdf",
    badgeIssued: "December 30, 2026",
  },
  {
    title: "Building Effective Human-Agent Teams (Beta)",
    estimatedLength: "45 minutes",
    lessons: 5,
    skills: "Human-agent collaboration, trust and human oversight",
    verifyUrl: "https://academy.claude.com/verify/c4ba2ef1d10eb1f247cfb7ad4180221f",
    pdf: "/assets/credentials/claude-academy-human-agent-teams.pdf",
    badgeIssued: "December 30, 2026",
  },
  {
    title: "Introduction to Subagents",
    estimatedLength: "30 minutes",
    lessons: 4,
    skills: "Specialized agents, task delegation and independent context",
  },
  {
    title: "Introduction to Agent Skills",
    estimatedLength: "1 hour",
    lessons: 6,
    skills: "Reusable instructions, agent skills and consistent workflows",
  },
  {
    title: "Introduction to Claude Cowork",
    estimatedLength: "2.5 hours",
    lessons: 14,
    skills: "Task delegation, file-based work, automation, plugins and permissions",
    verifyUrl: "https://academy.claude.com/verify/23a3f1a09da13da345da6d58fc14de70",
    badgeNote: "Verification link provided. The badge PDF is not on file, so the issue date is not shown here.",
  },
  {
    title: "Introduction to Claude Tag",
    estimatedLength: "2.5 hours",
    lessons: 11,
    skills: "Slack collaboration, shared instructions and recurring workflows",
    verifyUrl: "https://academy.claude.com/verify/a4552f55bcf5fbb412a4f82383f9bd76",
    pdf: "/assets/credentials/claude-academy-claude-tag.pdf",
    badgeIssued: "December 30, 2026",
  },
];

/** Totals as stated for this portfolio: 8 courses, 75 lessons, 14 h 15 min estimated, 6 badges. */
export const CLAUDE_TOTALS = {
  courses: 8,
  lessons: 75,
  estimatedLength: "14 hours and 15 minutes",
  badges: 6,
} as const;

/** Google credentials kept on the Education page. No PDF or verification link has been provided for either. */
export const GOOGLE_CREDENTIALS = [
  { name: "Google AI Professional Certificate" },
  { name: "Google AI Essentials" },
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
  intendedImpact: string;
  /** Capabilities that are planned but not yet built. Listed apart from the features. */
  planned?: readonly string[];
  tracks?: readonly string[];
  notice?: string;
  /** Authentic app screenshots. Rendered only when files are provided. */
  screenshots?: readonly { src: string; alt: string }[];
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "math-compass",
    name: "Math Compass",
    kicker: "Educational technology · Live",
    summary:
      "A math learning platform with 50 lessons across 10 tracks, practice, tests, formula tools and an AI coach for step-by-step help.",
    url: "", // filled from config at render time
    origin:
      "Math Compass was created because I grew up in a military family and experienced gaps in my education as a result of frequent moves. As a Gold Star child, I wanted to create something that would help students learn mathematics at their own pace, regardless of where they live or what their educational circumstances are.",
    problem:
      "Students who move often or change schools can miss foundations, and those gaps compound. Mathematics makes them especially visible.",
    solution:
      "A diagnostic checkup records right, wrong and skipped answers and suggests where to begin. Lessons, practice, lesson tests and unit mastery checks then build skills step by step, and a mistakes review queue brings back missed questions for focused retries.",
    features: [
      "Structured learning tracks: 50 lessons across 10 tracks, from number sense through calculus, linear algebra and discrete math.",
      "A diagnostic checkup that records right, wrong and skipped answers and suggests a starting point.",
      "Lessons with core ideas, written guides, diagrams and worked examples with step-by-step solutions.",
      "Practice, lesson tests and unit mastery checks.",
      "A mistakes review queue for focused retries on missed questions.",
      "Daily warm-up, timed practice sprint and times-tables trainer.",
      "A formula library with interactive calculators and a memorize deck.",
      "Visual labs with a fraction bar comparator and a number line explorer, plus a unit converter, calculator, scratchpad and focus timer.",
      "Progress tracking: mastery stats, streaks, a weekly study goal, bookmarks and per-lesson notes, with a JSON backup export and import.",
      "Printable worksheets and completion certificates with verification codes.",
      "An AI Math Coach with streaming replies, read-aloud and voice input.",
    ],
    tech: [
      "React 19, TypeScript, Vite 8 and Tailwind CSS 4 for the interface.",
      "Firebase Authentication and Cloud Firestore for optional sign-in and sync across devices. Progress is saved locally first, and local and cloud progress are merged.",
      "An installable progressive web app, built with Workbox so that its app shell and lessons remain available offline.",
      "Server-side AI routes, deployed as serverless functions, keep the AI provider's credentials on the server. Coach replies stream as they are generated, and voice input and read-aloud use the same server layer.",
      "Unit tests cover math utilities, validation and unit converters.",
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
    intendedImpact:
      "Give students a place to rebuild mathematical foundations at their own pace, wherever they live and whatever their school history. Progress tracking and certificates with verification codes give students a clear record of what they have practiced and learned.",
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
    screenshots: [],
  },
  {
    slug: "daybook",
    name: "Daybook",
    kicker: "Personal productivity · Preview",
    summary:
      "An integrated personal productivity workspace for priorities, calendar, habits, goals, study and applications, with an Intelligent Personal Assistant that proposes changes and waits for your approval.",
    url: "",
    origin:
      "I created Daybook because I felt behind with my personal schedule and wanted to develop greater consistency with my daily routines, fitness, skincare, schoolwork and personal responsibilities. I wanted one place where I could organize my life, stay disciplined and build habits that were meaningful to me.",
    problem:
      "Daily responsibilities, habits and goals were spread across separate tools, which made consistency harder to sustain.",
    solution:
      "Daybook brings the day into one private, installable workspace. The Intelligent Personal Assistant helps plan, capture and review, and every change it proposes waits for approval before anything is changed.",
    features: [
      "Customizable dashboard: today's date, a daily briefing, Top 3 priorities, tasks, habits and upcoming events, with cards that can be shown or hidden.",
      "Calendar with day, week and month views, conflict detection, and an optional Google Calendar connection.",
      "Priorities and tasks, with the three most important items for each day set at the top.",
      "Applications and career opportunities: track programs, applications and openings in one place.",
      "Content planner with list, calendar, checklist and tracker views.",
      "Focus command center with customizable tabs for applications, learning, a focus timer, study and goals.",
      "Study tools, including a learning hub and a study log.",
      "Fitness, skincare and habit tracking, each optional and configurable.",
      "Quick capture for tasks, events, habits, notes, expenses, contacts, learning items and applications.",
      "Intelligent Personal Assistant: chat, planning help, weekly reflection, and photo or screenshot analysis. Proposed changes wait for approval.",
      "A guided, ten-step onboarding that personalizes the workspace.",
      "Private accounts with sign-in, per-user data isolation, and an installable progressive web app.",
    ],
    tech: [
      "React and Vite for the interface, installable as a progressive web app.",
      "Firebase Authentication and Firestore for private accounts and per-user cloud data.",
      "Serverless API endpoints power the assistant for chat, image understanding, planning, weekly review and quick capture.",
      "Proposed changes are stored with a pending status and applied only after the person approves them.",
    ],
    skills: [
      "Product design for individual routines",
      "Full-stack development",
      "Authentication and data privacy",
      "AI assistant design with approval steps",
      "Progressive web apps",
    ],
    intendedImpact:
      "Help people build routines that fit their own lives, with one place to see priorities, habits, schedules and goals. The assistant is designed to suggest and never impose, so people stay in control of their own plans.",
    planned: [
      "Multi-model AI integration, so the assistant can use more than one AI provider. Planned, not yet shipped. Today the assistant runs on a single model.",
    ],
    notice: "Preview. Sign-in is required, so Daybook is not an open public demo.",
    screenshots: [],
  },
];

export const LIBRARY = [
  {
    paper: "No Music Is Inferior",
    sources: [
      "Benson, E. S. “You Are What You Listen To.” Monitor on Psychology, vol. 34, no. 7, July 2003. apa.org/monitor/julaug03/listen",
      "Bourdieu, Pierre. Cited in the paper for the link between taste and social position. The full reference is still to be confirmed.",
      "Lonsdale, Adam J., and Adrian C. North. “Why Do We Listen to Music? A Uses and Gratifications Analysis.” British Journal of Psychology, vol. 102, no. 1, 2011. doi.org/10.1348/000712610X506831",
      "Mehr, Samuel A., et al. “Universality and Diversity in Human Song.” Science, vol. 366, no. 6468, 2019. doi.org/10.1126/science.aax0868",
      "Rentfrow, Peter J., et al. “The Structure of Musical Preferences: A Five-Factor Model.” Journal of Personality and Social Psychology, vol. 100, 2011, pp. 1139–1157.",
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
