import type { Metadata } from "next";
import CaseStudy from "@/components/site/case-study";
import { PROJECTS } from "@/data/site";

const project = PROJECTS.find((p) => p.slug === "daybook")!;

export const metadata: Metadata = {
  title: "Daybook | Patrick Scallon",
  description: "Daybook case study: origin, problem, solution, features and technical decisions for a personal productivity workspace.",
};

export default function DaybookPage() {
  return (
    <main id="main">
      <CaseStudy project={project} />
    </main>
  );
}
