import type { Metadata } from "next";
import CaseStudy from "@/components/site/case-study";
import { PROJECTS } from "@/data/site";

const project = PROJECTS.find((p) => p.slug === "math-compass")!;

export const metadata: Metadata = {
  title: "Math Compass | Patrick Scallon",
  description: "Math Compass case study: origin, problem, solution, features, learning tracks and technical decisions.",
};

export default function MathCompassPage() {
  return (
    <main id="main">
      <CaseStudy project={project} />
    </main>
  );
}
