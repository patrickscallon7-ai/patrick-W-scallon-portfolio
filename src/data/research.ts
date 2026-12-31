/**
 * Research papers. Both are independent research papers (working papers), not
 * peer-reviewed publications. Sources are listed in the Library.
 */

export type ResearchPaper = {
  slug: "no-music-is-inferior" | "ralph-lauren-history-family-leadership-counterfeits";
  category: string;
  title: string;
  /** Date as printed on the paper, or as corrected for this site. */
  date: string;
  /** Sort key, ISO format. */
  sortDate: string;
  status: string;
  /** Short, engaging abstract for the index and the paper header. */
  abstract: string;
  question: string;
  motivation: string;
  methodology: readonly string[];
  findings: readonly string[];
  limitations: readonly string[];
  relevance: readonly string[];
  /** Local copy of the original PDF, under /public. */
  pdf: string;
  playlist: boolean;
  artwork: "score" | "ledger";
};

export const RESEARCH_STATUS = "Independent research paper · Not peer-reviewed";

export const PAPERS: readonly ResearchPaper[] = [
  {
    slug: "no-music-is-inferior",
    category: "Culture and music",
    title: "No Music Is Inferior: Taste, Difference, and Belonging in Music",
    date: "November 20, 2026",
    sortDate: "2026-11-20",
    status: RESEARCH_STATUS,
    abstract:
      "Music taste feels personal, but it is also social. This paper argues that no style of music is inherently inferior, and that rankings of genres usually say more about social position than about musical quality. It draws on research into musical preference and on a playlist of more than 1,200 tracks shared through Instagram Notes, and it names the limits of that evidence.",
    question:
      "Are musical tastes ranked on an objective scale, or do rankings mostly reflect identity, belonging and social position?",
    motivation:
      "Music is one of the fastest signals people use to judge one another. The paper asks why a different taste is so often treated as a flaw, and what the research actually says about that. It also asks what changes when people listen to music they would not have chosen.",
    methodology: [
      "Literature review: research on how musical preferences are structured and linked to personality, on why people listen to music, on what song looks like across human societies, and on how taste signals social position.",
      "Playlist evidence: “Instagram note’s songs,” a Spotify playlist of more than 1,200 tracks gathered from songs shared in Instagram Notes by friends and accounts I follow, over about three months. The playlist dates run from August 7 to October 24, 2026.",
      "Treatment of the playlist: an illustration of what people share, read track by track only where the argument requires it, not a statistical sample of any population.",
    ],
    findings: [
      "Music preferences cluster along several separate dimensions rather than one ladder, and they are linked to personality (Rentfrow and Gosling).",
      "Music taste works partly as a way of signaling who a person is, and judgments of taste help people place themselves relative to others (Benson; Bourdieu).",
      "Music is found in every society studied, and it varies more within societies than between them (Mehr et al.).",
      "Listeners mostly use music to manage their moods (Lonsdale and North).",
      "Rankings of music tend to say more about social position than about musical quality.",
    ],
    limitations: [
      "The playlist is not a random sample. It reflects the people I know and the accounts I follow, so it is likely tilted toward my own social circle and age group.",
      "A shared note shows that someone posted a song, not that they love it. The playlist shows variety, but not how much any one person cares about any one track.",
      "Taste changes over time. A collection built over a few months is a snapshot, not a fixed truth about anyone.",
      "The research cited does not settle why one person loves one song and skips another, and the categories used to describe music are still being refined.",
      "What would change the conclusion: a large study showing that listeners consistently rate some styles as more meaningful or more skilled across every culture.",
    ],
    relevance: [
      "For a reader: a practical habit of separating “I don’t like this” from “this is bad,” and of listening to what someone else loves before judging it.",
      "For my own work: it trains the same habit I bring to finance, which is to separate a claim from its evidence and to name what the evidence cannot show.",
    ],
    pdf: "/assets/research/no-music-is-inferior.pdf",
    playlist: true,
    artwork: "score",
  },
  {
    slug: "ralph-lauren-history-family-leadership-counterfeits",
    category: "Business and finance",
    title: "Ralph Lauren: History, Family, Leadership and Counterfeits",
    date: "December 29, 2026",
    sortDate: "2026-12-29",
    status: RESEARCH_STATUS,
    abstract:
      "How a line of ties sold in 1967 grew into a public company whose voting power still sits largely with the founder’s family. This paper follows the brand’s history and growth, its leadership, its family ownership and financial structure, and the counterfeit and trademark cases that test the Polo name.",
    question:
      "How did Ralph Lauren grow into a luxury brand, and what do its leadership and family ownership mean for investors and for protecting the brand?",
    motivation:
      "Imitation is common in menswear, and the paper started with a practical question: who actually runs a company like this, and why do so many people try to copy it? Because the company is public but family-controlled, the question also has a finance angle.",
    methodology: [
      "Company filings and materials: the 2025 proxy statement, the corporate governance and leadership pages, and the company’s anti-counterfeiting policy.",
      "Court reports, company news releases on counterfeit cases, and trade press, including Complex and The Fashion Law.",
      "Wikipedia for biographical background, checked against the sources above where possible.",
      "Where sources disagreed or could not be verified, the paper says so, and those items are not relied on.",
    ],
    findings: [
      "Class B shares, held by Ralph Lauren and members of his family, carry about 85% of the votes and about 36% of the economic ownership, according to the 2025 proxy statement.",
      "Ralph Lauren is executive chairman and chief creative officer. Patrice Louvet, who joined from Procter & Gamble, is president and chief executive officer.",
      "Fiscal 2025 revenue was $7,145.1 million on a constant-dollar basis, compared with $6,631.4 million reported for fiscal 2024, according to the 2025 proxy statement.",
      "Counterfeit enforcement cases in Italy in 2014 and in China in 2017 and 2018, and a long dispute over the Polo name in South Africa, which ended with an agreement in 2025 for Ralph Lauren to buy the Polo rights from LA Group.",
    ],
    limitations: [
      "Company sources are written by the company and show one side. Independent reporting is cited for the critical points.",
      "Two United States cases reported by Law360 could not be checked in full, so they are not relied on here.",
      "Biographical details come mainly from Wikipedia. The exact date of the company’s 1997 public listing is not relied on, and the paper uses the year only.",
      "Financial figures are as the company reports them in its 2025 proxy statement, and the paper cites them as reported.",
    ],
    relevance: [
      "For finance: counterfeits take sales from the real company and weaken its pricing power, and a dual-class structure concentrates voting control in fewer hands. Both are questions I would ask about any public company.",
      "For brand strategy: the paper traces how a brand built on a clear image grew through its own stores, film costumes, fragrances and new lines, and how it defends that image.",
    ],
    pdf: "/assets/research/ralph-lauren-history-family-leadership-counterfeits.pdf",
    playlist: false,
    artwork: "ledger",
  },
];
