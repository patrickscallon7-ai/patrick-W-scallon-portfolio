import type { Metadata } from "next";
import { delay } from "@/lib/style";
import { CLAUDE_BADGES, CLAUDE_COURSES_NO_BADGE } from "@/data/site";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";

export const metadata: Metadata = {
  title: "Education and credentials | Patrick Scallon",
  description: "Education, Project Destined commercial real estate training, Claude Academy completion badges and skills.",
};

export default function EducationPage() {
  return (
    <main id="main" className="canvas-overlay-mode">
      <section id="hero" className="wrap page-top">
        <p className="eyebrow reveal">Education &amp; credentials</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Education <span className="serif-italic">&amp; credentials.</span>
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
        <h2 id="claude-title" className="display-md reveal mt-3">
          Six courses completed. <span className="serif-italic">Four badges.</span>
        </h2>
        <p className="lede reveal mt-5">Each badge links to the verification page printed on it.</p>
        <ul className="reveal mt-8 divide-y divide-line border-y border-line">
          {CLAUDE_BADGES.map((badge) => (
            <li key={badge.name} className="grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
              <div className="grid gap-1">
                <span className="font-medium">{badge.name}</span>
                <span className="meta">Provider: {badge.provider}</span>
                <span className="meta">Estimated duration: {badge.duration}</span>
                <span className="meta">{badge.issued}</span>
              </div>
              <a className="card-link" href={badge.verifyUrl} target="_blank" rel="noopener noreferrer">
                Verify badge<span className="sr-only"> for {badge.name}</span>
              </a>
            </li>
          ))}
          {CLAUDE_COURSES_NO_BADGE.map((course) => (
            <li key={course.name} className="grid gap-1 py-5">
              <span className="font-medium">{course.name}</span>
              <span className="meta">Completed. No badge or verification link has been provided for this course.</span>
            </li>
          ))}
        </ul>
        <p className="notice mt-6">Upcoming: a Claude workshop.</p>
      </section>

      <section className="wrap section" aria-label="Other credentials and languages">
        <p className="eyebrow reveal">Other credentials and languages</p>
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
