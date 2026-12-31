/**
 * Site-wide configuration for Patrick Scallon's portfolio.
 * Secrets never live here: server-only values come from environment variables
 * (see .env.example).
 */
const config = {
  name: "Patrick Scallon",
  title: "Patrick Scallon | Student, entrepreneur and builder",
  description:
    "Patrick Scallon is a student, entrepreneur and builder with a growing interest in finance, real estate and technology.",
  tagline: "Student · Entrepreneur · Builder",
  // Public origin used for canonical URLs, sitemap and Open Graph.
  // Set NEXT_PUBLIC_SITE_URL in the deployment environment.
  site: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  linkedin: "https://www.linkedin.com/in/patrick-scallon-303199440",
  instagram: "https://www.instagram.com/patrickwscallon/",
  mathCompassUrl: "https://math-compass-sigma.vercel.app/",
  daybookUrl:
    "https://ais-pre-gwzekvi6ztkfvs35a3rewt-588602026243.us-west1.run.app/",
  researchPlaylistUrl: "https://open.spotify.com/playlist/79umGhuJV7tIlBhzvdkQVw",
} as const;

/** Credit required by the MIT-licensed template. Keep in the README and footer. */
export const TEMPLATE_CREDIT = {
  text: "Built from the open-source 3D Portfolio template by Naresh Khatri (MIT).",
  href: "https://github.com/Naresh-Khatri/3d-portfolio",
};

export { config };
