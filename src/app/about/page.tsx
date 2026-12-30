import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";
import { SHAPED_ME } from "@/data/site";

export const metadata: Metadata = {
  title: "About | Patrick Scallon",
  description:
    "About Patrick Scallon: education, entrepreneurship, technology projects, real estate training and career goals.",
};

const PARAGRAPHS = [
  "I’m Patrick Scallon, a student, entrepreneur and builder with a growing interest in finance, real estate and technology. I’ve always enjoyed understanding how things work, but what interests me most is taking what I’ve learned and turning it into something useful.",
  "My introduction to entrepreneurship began in 2020 with Chef King’s Table. Growing peppers, developing products and eventually getting my Cowboy Candy into two independent retail stores taught me more about business than a textbook alone could. It showed me the importance of persistence, building relationships and being willing to learn from mistakes.",
  "Growing up as a Gold Star child in a military family, I moved often and changed schools frequently. Those changes left gaps in my learning, and mathematics was one of the subjects where they became especially noticeable. That experience is why I built Math Compass, a platform that helps students learn mathematics at their own pace, wherever they live. Daybook began with my own desire to become more disciplined and organized in everyday life. Both projects reflect my belief that technology should solve real problems.",
  "My experience supporting adults with disabilities through adaptive recreation has also taught me the importance of patience, empathy and making opportunities accessible to others.",
  "Academically, I am continuing my education through Liberty while developing my knowledge of commercial real estate, investment and artificial intelligence. My long-term ambition is to build a career in global real estate and private equity, combining entrepreneurship with an international perspective.",
  "Outside of my professional interests, you will often find me reading, listening to classical music or exploring new cultures. I’m still learning, challenging myself and discovering what I can build next. Ultimately, I want the work I do to create value beyond myself.",
];

export default function AboutPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">About</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Driven by curiosity. <span className="serif-italic">Grounded in experience.</span>
        </h1>
      </section>

      <section className="wrap section">
        <div className="case-grid">
          <figure className="reveal m-0 grid gap-3 md:sticky md:top-28 md:self-start" style={delay(80)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/portrait.jpg"
              alt="Portrait of Patrick Scallon"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
              width={800}
              height={1000}
            />
            <figcaption className="meta">Patrick Scallon</figcaption>
          </figure>
          <div className="essay reveal" style={delay(160)}>
            {PARAGRAPHS.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="shaped-title">
        <p className="eyebrow reveal">What shaped me</p>
        <h2 id="shaped-title" className="display-md reveal mt-3" style={delay(60)}>
          Three experiences that <span className="serif-italic">set my direction.</span>
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {SHAPED_ME.map((item, i) => (
            <li key={item.title} className="card reveal list-none" style={delay(i * 100)}>
              <span className="meta">0{i + 1}</span>
              <h3 className="text-[1.2rem]">{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 reveal">
          <Link className="card-link" href="/experience">See the experience timeline</Link>
        </p>
      </section>
    </main>
  );
}
