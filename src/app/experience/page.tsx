import type { Metadata } from "next";
import { delay } from "@/lib/style";
import MilestoneTimeline from "@/components/site/milestone-timeline";

export const metadata: Metadata = {
  title: "Experience | Patrick Scallon",
  description:
    "Professional experience and milestones: Chef King’s Table, Nashville Parks and Recreation, Project Destined and Liberty University.",
};

export default function ExperiencePage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Professional experience</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Operating experience, <span className="serif-italic">documented honestly.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          Each milestone is a professional or educational step, with the dates and scope I can document. The chart shows the order of those
          steps, not financial results.
        </p>
      </section>

      <section className="wrap section">
        <p className="eyebrow reveal">Trajectory · 2020 – present</p>
        <h2 className="display-md reveal mt-3" style={delay(60)}>
          Progression, <span className="serif-italic">since 2020.</span>
        </h2>
        <div className="mt-10">
          <MilestoneTimeline />
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow reveal">Experience in detail</p>
        <div className="grid-2 mt-8">
          <article className="card reveal">
            <p className="meta">Scotts Hill, TN · May 2020 – present</p>
            <h3>Chef King’s Table</h3>
            <p className="role">Farm-to-Table Entrepreneur / Value-Added Agricultural Producer</p>
            <ul className="clean">
              <li>Seed to shelf: grew and harvested jalapeños, then produced Cowboy Candy and a specialty caramel sauce.</li>
              <li>Developed recipes, produced and packaged products, and managed quality control.</li>
              <li>Handled branding, pricing and marketing for each product.</li>
              <li>Approached independent store owners and earned product placement in two independently owned retail stores. I do not own these stores.</li>
              <li>Sold directly at farmers markets and built customer relationships.</li>
              <li>Completed the Tennessee State University New Farmer Academy as the program’s youngest participant.</li>
            </ul>
          </article>
          <article className="card reveal" style={delay(120)}>
            <p className="meta">Nashville, TN · May – August 2025</p>
            <h3>Nashville Parks and Recreation</h3>
            <p className="role">Adaptive Recreation Program Assistant</p>
            <ul className="clean">
              <li>Supported adults with developmental disabilities through adapted recreation.</li>
              <li>Taught game rules and demonstrated activities, adapting support to each person’s abilities.</li>
              <li>Supervised pool and community activities with safety and inclusion first.</li>
              <li>Resolved conflicts calmly and reinforced fair play and respectful interaction.</li>
            </ul>
            <p className="notice">Separately, I have about three years of informal support experience through side jobs and personal experience. That is not formal employment.</p>
          </article>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="impact-title">
        <div className="case-grid">
          <div className="reveal">
            <p className="eyebrow">Community impact</p>
            <h2 id="impact-title" className="display-md mt-3">Empathy, accessibility and the reason I build.</h2>
          </div>
          <div className="essay reveal" style={delay(120)}>
            <p>Supporting adults with disabilities taught me that everyone deserves a fair chance to take part. Patience and empathy shape how I adapt an activity to each person, and that same idea of accessibility drives my work in educational technology.</p>
            <p>Frequent school changes showed me how easily a learner can fall behind. That is why I built Math Compass to let students learn at their own pace, and why Daybook is designed around individual routines rather than a single template.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
