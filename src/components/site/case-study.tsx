import Link from "next/link";
import Image from "next/image";
import { config } from "@/data/config";
import { delay } from "@/lib/style";
import type { Project } from "@/data/site";

const liveUrl = (slug: Project["slug"]) => (slug === "math-compass" ? config.mathCompassUrl : config.daybookUrl);

export default function CaseStudy({ project, skillsTitle = "Skills demonstrated" }: { project: Project; skillsTitle?: string }) {
  const url = liveUrl(project.slug);
  const isDaybook = project.slug === "daybook";
  return (
    <article className="wrap page-top">
      <Link href="/projects" className="meta no-underline hover:underline">&larr; All projects</Link>
      <p className="eyebrow reveal mt-8" style={delay(40)}>{project.kicker}</p>
      <h1 className="display-lg reveal mt-3 font-serif" style={delay(80)}>{project.name}</h1>
      <p className="lede reveal mt-5" style={delay(120)}>{project.summary}</p>
      <div className="btn-row reveal" style={delay(160)}>
        <a className="btn btn-solid" href={url} target="_blank" rel="noopener noreferrer">
          {isDaybook ? "Open Daybook preview" : "Visit Math Compass"}
        </a>
      </div>
      {project.notice && <p className="notice mt-6 max-w-2xl">{project.notice}</p>}

      {project.screenshots && project.screenshots.length > 0 && (
        <ul className="case-shots mt-16 grid gap-6 md:grid-cols-2">
          {project.screenshots.map((shot) => (
            <li key={shot.src} className="reveal overflow-hidden rounded-2xl border border-line">
              <Image src={shot.src} alt={shot.alt} width={1280} height={800} className="h-auto w-full" />
            </li>
          ))}
        </ul>
      )}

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
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Intended impact</h2>
            <p className="text-charcoal">{project.intendedImpact}</p>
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
            <p className="meta">Built and available in the current version.</p>
            <ul className="clean">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
          {project.planned && project.planned.length > 0 && (
            <section className="grid gap-3">
              <h2 className="text-[1.35rem]">Planned, not yet built</h2>
              <ul className="clean">{project.planned.map((p) => <li key={p} className="text-charcoal">{p}</li>)}</ul>
            </section>
          )}
          <section className="grid gap-3">
            <h2 className="text-[1.35rem]">Technical development</h2>
            <ul className="clean">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
