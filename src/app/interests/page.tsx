import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";

export const metadata: Metadata = {
  title: "Interests | Patrick Scallon",
  description: "Interests of Patrick Scallon: reading, chess, classical music, menswear, travel and exploring new cultures.",
};

const INTERESTS = [
  { kicker: "Reading", title: "Always reading", body: "You will often find me reading. I am still learning, and I am always looking for what to try next." },
  { kicker: "Chess", title: "Thinking ahead", body: "I play chess and enjoy thinking several moves ahead." },
  {
    kicker: "Classical music",
    title: "Music without rankings",
    body: "I prefer classical music, but I also listen across genres. I don’t think any style ranks above another.",
    link: { href: "/research", label: "Read the paper" },
  },
  {
    kicker: "Menswear and brand history",
    title: "How a brand is built",
    body: "I got into menswear recently, which led me to study how Ralph Lauren was built, and how its name is defended.",
    link: { href: "/research", label: "See the research" },
  },
  {
    kicker: "Travel and new cultures",
    title: "Curiosity about people",
    body: "Exploring new cultures keeps me curious about how other people see the world, and why they value what they value.",
  },
] as const;

export default function InterestsPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Interests</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Curious <span className="serif-italic">outside the office.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          Outside my professional interests, these are the things that keep me thinking.
        </p>
      </section>
      <section className="wrap section">
        <div className="grid-3">
          {INTERESTS.map((item, i) => (
            <article key={item.kicker} className="card reveal" style={delay(i * 90)}>
              <p className="meta">{item.kicker}</p>
              <h2 className="text-[1.35rem]">{item.title}</h2>
              <p>{item.body}</p>
              {"link" in item && item.link && (
                <p className="mt-auto">
                  <Link className="card-link" href={item.link.href}>{item.link.label}</Link>
                </p>
              )}
            </article>
          ))}
        </div>
        <p className="lede reveal mt-16">I’m still learning, challenging myself and discovering what I can build next.</p>
      </section>
    </main>
  );
}
