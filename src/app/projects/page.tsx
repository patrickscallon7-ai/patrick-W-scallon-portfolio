import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";
import { PROJECTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects | Patrick Scallon",
  description: "Case studies for Math Compass and Daybook: origin, problem, solution, features and technical decisions.",
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Projects · Case studies</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Products built from <span className="serif-italic">real problems.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          Two live products, each with a personal origin, a clear problem, the solution I built and the technical choices behind it.
        </p>
      </section>
      <section className="wrap section">
        <div className="grid gap-6">
          {PROJECTS.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="card reveal group no-underline transition-colors hover:border-ink md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10"
              style={delay(i * 100)}
            >
              <div className="grid gap-3">
                <p className="meta">{project.kicker}</p>
                <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)]">{project.name}</h2>
                <p className="text-charcoal">{project.summary}</p>
              </div>
              <span className="card-link mt-6 w-fit md:mt-0">Read the case study &rarr;</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
