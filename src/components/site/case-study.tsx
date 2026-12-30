import Link from "next/link";
import { config } from "@/data/config";
import { delay } from "@/lib/style";
import type { Project } from "@/data/site";

const liveUrl = (slug: Project["slug"]) => (slug === "math-compass" ? config.mathCompassUrl : config.daybookUrl);

export default function CaseStudy({ project, skillsTitle = "Skills demonstrated" }: { project: Project; skillsTitle?: string }) {
  const url = liveUrl(project.slug);
  return (
    <article className="wrap page-top">
      <Link href="/projects" className="meta no-underline hover:underline">&larr; All projects</Link>
      <p className="eyebrow reveal mt-8" style={delay(40)}>{project.kicker}</p>
      <h1 className="display-lg reveal mt-3" style={delay(80)}>{project.name}</h1>
      <p className="lede reveal mt-5" style={delay(120)}>{project.summary}</p>
      <div className="btn-row reveal" style={delay(160)}>
        <a className="btn btn-solid" href={url} target="_blank" rel="noopener noreferrer">
          {project.slug === "math-compass" ? "Visit Math Compass" : "Open Daybook preview"}
        </a>
      </div>
      {project.notice && <p className="notice mt-6 max-w-2xl">{project.notice}</p>}

      <div className="case-grid mt-16 pb-6">
        <div className="reveal grid gap-8">
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Origin</h2>
            <p className="text-charcoal">{project.origin}</p>
          </section>
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Problem</h2>
            <p className="text-charcoal">{project.problem}</p>
          </section>
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Solution</h2>
            <p className="text-charcoal">{project.solution}</p>
          </section>
          {project.tracks && (
            <section className="grid gap-3">
              <h2 className="text-[1.35rem]">Learning tracks</h2>
              <div>{project.tracks.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </section>
          )}
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">{skillsTitle}</h2>
            <div>{project.skills.map((s) => <span key={s} className="tag">{s}</span>)}</div>
          </section>
        </div>
        <div className="reveal grid gap-8" style={delay(120)}>
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Features</h2>
            <ul className="clean">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Technical decisions</h2>
            <ul className="clean">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
