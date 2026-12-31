import type { Metadata } from "next";
import { delay } from "@/lib/style";
import {
  CLAUDE_COURSES,
  CLAUDE_PROVIDER,
  CLAUDE_TOTALS,
  GOOGLE_CREDENTIALS,
} from "@/data/site";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";

export const metadata: Metadata = {
  title: "Education and credentials | Patrick Scallon",
  description:
    "Education, Project Destined commercial real estate training, and eight completed Claude Academy courses with verification links and badge PDFs.",
};

export default function EducationPage() {
  return (
    <main id="main" className="canvas-overlay-mode">
      <section id="hero" className="wrap page-top">
        <p className="eyebrow reveal">Education &amp; credentials</p>
        <h1 className="display-lg reveal mt-4 font-serif" style={delay(60)}>
          Education <span className="italic">&amp; credentials.</span>
        </h1>
      </section>

      <section className="wrap section">
        <p className="eyebrow reveal">Education</p>
        <div className="grid-3 mt-8">
          <article className="card reveal">
            <p className="meta">Current studies</p>
            <h2 className="text-[1.35rem]">Liberty University</h2>
            <p>Pursuing education through Liberty, including dual-enrollment and paralegal studies.</p>
            <p>Interests: real estate, finance, risk management and private equity.</p>
            <p className="notice">In progress. No degree is complete yet.</p>
          </article>
          <article className="card reveal" style={delay(120)}>
            <p className="meta">Completed</p>
            <h2 className="text-[1.35rem]">Tennessee State University</h2>
            <p>New Farmer Academy graduate, and the program’s youngest participant to complete it.</p>
          </article>
          <article className="card reveal" style={delay(240)}>
            <p className="meta">Training</p>
            <h2 className="text-[1.35rem]">Project Destined</h2>
            <p><strong className="font-medium">Completed:</strong> Commercial Real Estate Fundamentals Level I: Market &amp; Property Analysis.</p>
            <p className="notice"><strong className="font-medium">Upcoming:</strong> Commercial Real Estate Fundamentals Level II: Valuation, scheduled for January 15, 2027. Not yet completed.</p>
          </article>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="claude-title">
        <p className="eyebrow reveal">Claude Academy</p>
        <h2 id="claude-title" className="display-md reveal mt-3 font-serif">
          Eight courses completed. <span className="italic">Six badges.</span>
        </h2>
        <dl className="reveal mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4" aria-label="Claude Academy totals">
          <div className="bg-surface p-5"><dt className="meta">Courses completed</dt><dd className="m-0 mt-2 font-serif text-[2.4rem] leading-none">{CLAUDE_TOTALS.courses}</dd></div>
          <div className="bg-surface p-5"><dt className="meta">Lessons</dt><dd className="m-0 mt-2 font-serif text-[2.4rem] leading-none">{CLAUDE_TOTALS.lessons}</dd></div>
          <div className="bg-surface p-5"><dt className="meta">Estimated coursework</dt><dd className="m-0 mt-2 font-serif text-[1.5rem] leading-tight">{CLAUDE_TOTALS.estimatedLength}</dd></div>
          <div className="bg-surface p-5"><dt className="meta">Completion badges</dt><dd className="m-0 mt-2 font-serif text-[2.4rem] leading-none">{CLAUDE_TOTALS.badges}</dd></div>
        </dl>
        <p className="notice reveal mt-4">
          Estimated course length is the listed duration of each course. It is not a record of my actual study time.
        </p>

        <ol className="reveal mt-10 divide-y divide-line border-y border-line">
          {CLAUDE_COURSES.map((course, i) => (
            <li key={course.title} className="grid gap-5 py-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-12">
              <div className="grid content-start gap-3">
                <p className="meta">{String(i + 1).padStart(2, "0")} · Completed</p>
                <h3 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">{course.title}</h3>
                <p className="meta">Provider: {CLAUDE_PROVIDER}</p>
                {course.badgeIssued ? (
                  <p className="meta">Badge issued: {course.badgeIssued}</p>
                ) : (
                  <p className="meta">{course.badgeNote ?? "Completed. No badge or verification link has been provided for this course."}</p>
                )}
                <p className="text-charcoal">{course.skills}.</p>
              </div>

              <div className="grid content-start gap-4">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <dt className="meta">Estimated length</dt>
                  <dd className="m-0">{course.estimatedLength}</dd>
                  <dt className="meta">Lessons</dt>
                  <dd className="m-0">{course.lessons}</dd>
                </dl>
                <div className="flex flex-wrap gap-x-5 gap-y-3">
                  {course.verifyUrl && (
                    <a className="card-link" href={course.verifyUrl} target="_blank" rel="noopener noreferrer">
                      Verify badge<span className="sr-only"> for {course.title}</span>
                    </a>
                  )}
                  {course.pdf && (
                    <>
                      <a className="card-link" href={course.pdf} target="_blank" rel="noopener noreferrer">
                        Preview PDF<span className="sr-only"> of the {course.title} badge</span>
                      </a>
                      <a className="card-link" href={course.pdf} download>
                        Download PDF<span className="sr-only"> of the {course.title} badge</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="notice mt-8">Upcoming: a Claude workshop. It is not yet completed, and it is not counted above.</p>
      </section>

      <section className="wrap section" aria-labelledby="google-title">
        <p className="eyebrow reveal">Google credentials</p>
        <h2 id="google-title" className="display-md reveal mt-3 font-serif">
          Google AI <span className="italic">credentials.</span>
        </h2>
        <ul className="reveal mt-8 grid gap-4 md:grid-cols-2">
          {GOOGLE_CREDENTIALS.map((credential) => (
            <li key={credential.name} className="card list-none">
              <p className="meta">Credential</p>
              <h3 className="mt-2 font-serif text-[1.6rem] leading-tight">{credential.name}</h3>
              <p className="notice mt-4">No PDF or verification link has been provided for this credential.</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-label="Languages">
        <p className="eyebrow reveal">Languages</p>
        <div className="grid-2 mt-8">
          <article className="card reveal">
            <p className="meta">Languages</p>
            <h2 className="text-[1.35rem]">Spanish</h2>
            <p>Introductory study.</p>
          </article>
        </div>
      </section>

      <div className="relative mt-24">
        <AnimatedBackground />
        <SkillsSection />
      </div>
    </main>
  );
}
