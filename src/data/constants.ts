/**
 * Keycap skills for the 3D keyboard on the Education page.
 * Order = keycap layout, six per row.
 */
export enum SkillNames {
  ENTREPRENEURSHIP = "entrepreneurship",
  RETAIL = "retail",
  RESEARCH = "research",
  FINANCE = "finance",
  AI_DEVELOPMENT = "ai-development",
  COMMUNITY = "community",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  /** Accent used by the HTML hover glow. Ink only; no green anywhere. */
  color: string;
  /** Icon artwork printed on the keycap. */
  icon: string;
  /** Optional separate artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const CAP = "#2c2c2b";
const INK = "#0d0d0d";

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.ENTREPRENEURSHIP]: {
    id: 1,
    name: "entrepreneurship",
    label: "Entrepreneurship",
    shortDescription: "Product development, pricing, branding and customer engagement.",
    color: INK,
    icon: "/assets/keyboard/skills/entrepreneurship.svg",
    keyboardColor: CAP,
  },
  [SkillNames.RETAIL]: {
    id: 2,
    name: "retail",
    label: "Retail distribution",
    shortDescription: "Approaching independent store owners and placing products on their shelves.",
    color: INK,
    icon: "/assets/keyboard/skills/retail.svg",
    keyboardColor: CAP,
  },
  [SkillNames.RESEARCH]: {
    id: 3,
    name: "research",
    label: "Research",
    shortDescription: "Analytical papers, with sources checked against filings and court reports.",
    color: INK,
    icon: "/assets/keyboard/skills/research.svg",
    keyboardColor: CAP,
  },
  [SkillNames.FINANCE]: {
    id: 4,
    name: "finance",
    label: "Financial analysis",
    shortDescription: "Reading proxy statements and filings to understand ownership and governance.",
    color: INK,
    icon: "/assets/keyboard/skills/finance.svg",
    keyboardColor: CAP,
  },
  [SkillNames.AI_DEVELOPMENT]: {
    id: 5,
    name: "ai-development",
    label: "AI-assisted development",
    shortDescription: "Building and shipping live web applications with AI-assisted tools.",
    color: INK,
    icon: "/assets/keyboard/skills/ai-development.svg",
    keyboardColor: CAP,
  },
  [SkillNames.COMMUNITY]: {
    id: 6,
    name: "community",
    label: "Community service",
    shortDescription: "Supporting adults with developmental disabilities through adapted recreation.",
    color: INK,
    icon: "/assets/keyboard/skills/community.svg",
    keyboardColor: CAP,
  },
};
