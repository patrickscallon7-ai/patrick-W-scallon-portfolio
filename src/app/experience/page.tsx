import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";
import MilestoneTimeline from "@/components/site/milestone-timeline";

export const metadata: Metadata = {
  title: "Experience | Patrick Scallon",
  description:
    "Professional experience and milestones: Chef King’s Table, Nashville Parks and Recreation, community impact, Project Destined and Liberty University.",
};

const QUALITIES = [
  { title: "Patience", body: "Taught game rules and demonstrated activities at each person’s pace." },
  { title: "Empathy", body: "Adapted hands-on support to each person’s abilities and needs." },
  { title: "Responsibility", body: "Supervised pool and community activities with safety and inclusion first." },
  { title: "Communication", body: "Explained activities clearly, and resolved conflicts calmly." },
  { title: "Inclusion", body: "Encouraged full participation so that everyone could take part." },
] as const;

export default function ExperiencePage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Professional experience</p>
        <h1 className="display-lg reveal mt-4 font-serif" style={delay(60)}>
          Operating experience, <span className="italic">documented honestly.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          Each milestone is a professional or educational step, with the dates and scope I can document. The chart shows the order of those
          steps, not financial results.
        </p>
      </section>

      {/* Chef King's Table */}
      <section className="wrap section" aria-labelledby="chef-title">
        <div className="case-grid items-start">
          <figure className="reveal m-0 grid gap-4 md:sticky md:top-28">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/chef-king-childhood.jpg"
              alt="Childhood photo of Patrick Scallon wearing a chef’s hat and a Chef Patrick apron."
              width={512}
              height={640}
              className="h-auto w-full max-w-[30rem] rounded-2xl"
            />
            <figcaption className="font-serif text-[1.35rem] italic leading-snug text-charcoal">
              “Where my passion for cooking and entrepreneurship began.”
            </figcaption>
          </figure>
          <div className="grid gap-6">
            <p className="eyebrow reveal" style={delay(80)}>Entrepreneurship · Since 2020</p>
            <h2 id="chef-title" className="display-md reveal font-serif [text-wrap:balance]" style={delay(120)}>
              Chef King’s <span className="italic">Table.</span>
            </h2>
            <div className="essay reveal" style={delay(160)}>
              <p>
                I have developed and operated Chef King’s Table since 2020, in Scotts Hill, Tennessee. What began with a love of cooking
                grew into a farm-to-table business, and the work runs from the field to the shelf.
              </p>
              <p>
                It starts with agricultural cultivation and harvesting. I grow and harvest jalapeños, then turn the harvest into finished
                products through farm-to-table production.
              </p>
              <p>
                My specialty is Cowboy Candy, a candied jalapeño, along with a specialty caramel sauce. Developing each product meant more than
                a good recipe. It meant quality control, packaging, branding and pricing that I could stand behind.
              </p>
              <p>
                I sell at farmers’ markets, where every sale is also a conversation. Those conversations taught me what customers come back
                for, and how to build relationships that last.
              </p>
              <p>
                Placing Cowboy Candy in two independently owned retail stores was a test of whether a product could earn its place on
                someone else’s shelf. I do not own those stores. They are independent businesses that chose to carry my products.
              </p>
              <p>
                I also completed Tennessee State University’s New Farmer Academy, as the program’s youngest participant. The passion that began
                with cooking grew into practical experience in entrepreneurship, sales and product development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow reveal">Trajectory · 2020 – present</p>
        <h2 className="display-md reveal mt-3 font-serif" style={delay(60)}>
          Progression, <span className="italic">since 2020.</span>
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
          </article>
        </div>
      </section>

      {/* Nashville Parks: particular focus */}
      <section className="wrap section" aria-labelledby="nashville-title">
        <div className="case-grid">
          <div className="reveal grid content-start gap-4">
            <p className="eyebrow">Formal employment · 2025</p>
            <h2 id="nashville-title" className="display-md font-serif [text-wrap:balance]">
              Adaptive Recreation Program Assistant, <span className="italic">Nashville Parks and Recreation.</span>
            </h2>
            <p className="meta">May to August 2025</p>
          </div>
          <div className="essay reveal" style={delay(120)}>
            <p>
              In 2025 I supported adults with developmental disabilities through adaptive recreation programs in Nashville. The work came down
              to meeting each person where they were, and helping them take part fully in activities, from aquatic programs to community events.
            </p>
            <ul className="clean mt-6 grid gap-5 md:grid-cols-2">
              {QUALITIES.map((q) => (
                <li key={q.title} className="grid gap-1 border-t border-line pt-4">
                  <span className="font-serif text-[1.35rem]">{q.title}</span>
                  <span className="text-charcoal">{q.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Informal support: separate from employment */}
      <section className="wrap section" aria-labelledby="informal-title">
        <div className="case-grid">
          <div className="reveal grid content-start gap-4">
            <p className="eyebrow">Informal support · Not formal employment</p>
            <h2 id="informal-title" className="display-md font-serif [text-wrap:balance]">
              About three years of <span className="italic">informal support.</span>
            </h2>
          </div>
          <div className="essay reveal" style={delay(120)}>
            <p>
              Separately from my formal roles, I have about three years of informal support experience, gained through side jobs and personal
              experience. I list it apart from employment so the difference is clear.
            </p>
            <p>
              It taught me patience and empathy, which I later brought into adaptive recreation work.
            </p>
          </div>
        </div>
      </section>

      {/* Community impact */}
      <section className="wrap section" aria-labelledby="impact-title">
        <div className="case-grid">
          <div className="reveal">
            <p className="eyebrow">Community impact</p>
            <h2 id="impact-title" className="display-md mt-3 font-serif [text-wrap:balance]">
              Inclusion and educational <span className="italic">accessibility.</span>
            </h2>
          </div>
          <div className="essay reveal" style={delay(120)}>
            <p>
              Supporting adults with disabilities taught me that everyone deserves a fair chance to take part. Patience and empathy shape how I
              adapt an activity to each person, and that same idea of accessibility drives my work in educational technology.
            </p>
            <p>
              Frequent school changes showed me how easily a learner can fall behind. That experience is the reason I built{" "}
              <Link className="card-link" href="/projects/math-compass">Math Compass</Link>, so that students can learn mathematics at their own
              pace, wherever they live. Making learning accessible to people who have been left behind is the purpose behind that project.
            </p>
            <p>
              Daybook follows the same idea for everyday life: a workspace designed around individual routines rather than a single template. You
              can read about it in the <Link className="card-link" href="/projects/daybook">Daybook case study</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Project Destined */}
      <section className="wrap section" aria-labelledby="cre-title">
        <div className="case-grid">
          <div className="reveal grid content-start gap-4">
            <p className="eyebrow">Commercial real estate training</p>
            <h2 id="cre-title" className="display-md font-serif [text-wrap:balance]">
              Project Destined, <span className="italic">and where it leads.</span>
            </h2>
          </div>
          <div className="grid gap-6">
            <div className="essay reveal" style={delay(120)}>
              <p>
                Through Project Destined, I completed Commercial Real Estate Fundamentals Level I: Market &amp; Property Analysis. Level II,
                Valuation, is scheduled for January 15, 2027, and I have not yet completed it.
              </p>
              <p>
                This training is central to my goals in finance, real estate investment and private equity. Market and property analysis is the
                foundation for judging whether an asset is worth its price. Valuation is the skill that turns that judgment into a decision.
                Private equity depends on the same habits: understanding what an asset is worth, and what could go wrong with it.
              </p>
            </div>
            <p className="reveal" style={delay(180)}>
              <Link className="card-link" href="/education">See the full education and credentials page</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
