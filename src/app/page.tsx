import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";
import { PROJECTS, RIGHT_NOW, STATS, TERM_SHEET } from "@/data/site";

export const metadata: Metadata = {
  title: "Patrick Scallon | Student, entrepreneur and builder",
  description:
    "Patrick Scallon is a student, entrepreneur and builder with a growing interest in finance, real estate and technology.",
};

export default function HomePage() {
  return (
    <main id="main">
      <section className="wrap page-top grid gap-8" aria-labelledby="hero-title">
        <p className="eyebrow reveal">Student · Entrepreneur · Builder</p>
        <h1 id="hero-title" className="display-lg reveal" style={delay(80)}>
          Patrick Scallon
        </h1>
        <p className="lede reveal" style={delay(160)}>
          A student, entrepreneur and builder with a growing interest in finance, real estate and technology. I have always
          enjoyed understanding how things work, and I want what I learn to become something useful.
        </p>
        <div className="btn-row reveal" style={delay(240)}>
          <Link className="btn btn-solid" href="/projects">View projects</Link>
          <Link className="btn" href="/contact">Let’s talk</Link>
        </div>
        <p className="meta reveal flex flex-wrap gap-x-5 gap-y-1" style={delay(300)}>
          <span>Scotts Hill, Tennessee</span>
          <span>Liberty University</span>
          <span>Commercial real estate</span>
        </p>
      </section>

      <section className="wrap section" aria-label="Key figures">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="reveal flex flex-col gap-2 bg-surface p-6 md:p-8" style={delay(i * 90)}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="m-0 text-[clamp(2.6rem,5vw,3.8rem)] font-semibold leading-none tracking-tight">{stat.value}</dd>
              <p className="text-[0.95rem] text-charcoal">{stat.label}</p>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section" aria-labelledby="summary-title">
        <p className="eyebrow reveal">Thirty-second summary</p>
        <h2 id="summary-title" className="display-md reveal mt-3" style={delay(60)}>
          The short version.
        </h2>
        <dl className="reveal mt-10 divide-y divide-line border-y border-line" style={delay(120)}>
          {TERM_SHEET.map((row) => (
            <div key={row.label} className="grid gap-2 py-4 md:grid-cols-[minmax(0,220px)_1fr] md:gap-8">
              <dt className="eyebrow pt-1">{row.label}</dt>
              <dd className="m-0 text-charcoal">{row.summary}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 reveal">
          <Link className="card-link" href="/about">Read more about me</Link>
        </p>
      </section>

      <section className="wrap section" aria-labelledby="work-title">
        <p className="eyebrow reveal">Selected work</p>
        <h2 id="work-title" className="display-md reveal mt-3" style={delay(60)}>
          Two products, built from real problems.
        </h2>
        <div className="grid-2 mt-10">
          {PROJECTS.map((project, i) => (
            <article key={project.slug} className="card reveal" style={delay(i * 120)}>
              <p className="meta">{project.kicker}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Link className="card-link mt-auto w-fit" href={`/projects/${project.slug}`}>
                Read the case study
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="now-title">
        <p className="eyebrow reveal">Right now</p>
        <h2 id="now-title" className="display-md reveal mt-3" style={delay(60)}>
          What I am working on.
        </h2>
        <ul className="clean reveal mt-8" style={delay(120)}>
          {RIGHT_NOW.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="cta-title">
        <div className="reveal rounded-3xl border border-line bg-surface p-8 md:p-14">
          <h2 id="cta-title" className="display-md">
            Open to conversations about <span className="serif-italic">internships, research and entrepreneurship.</span>
          </h2>
          <div className="btn-row">
            <Link className="btn btn-solid" href="/contact">Contact me</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
