import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";

export const metadata: Metadata = {
  title: "Interests | Patrick Scallon",
  description:
    "Interests of Patrick Scallon: classical music, reading on finance and psychology, chess, menswear and brand history, and cultures across Asia.",
};

const SECTIONS = [
  { id: "classical", label: "Classical music" },
  { id: "reading", label: "Reading" },
  { id: "chess", label: "Chess" },
  { id: "menswear", label: "Menswear and brands" },
  { id: "culture", label: "Travel and culture" },
] as const;

const BOOKS = [
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    reflection:
      "I appreciate how this book explains the role of behavior, patience and discipline in financial decisions. It emphasizes how our habits and attitudes influence long-term financial success.",
  },
  {
    title: "The Black Swan",
    author: "Nassim Nicholas Taleb",
    reflection:
      "I value the way this book challenges conventional thinking about uncertainty and risk. It encourages a more adaptable approach to decision-making, business and investment.",
  },
  {
    title: "The Courage to Be Disliked",
    author: "Ichiro Kishimi and Fumitake Koga",
    reflection:
      "I appreciate its exploration of personal responsibility, independence and the importance of living without constantly seeking the approval of others.",
  },
] as const;

export default function InterestsPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Interests</p>
        <h1 className="display-lg reveal mt-4 font-serif" style={delay(60)}>
          Curious <span className="italic">outside the office.</span>
        </h1>
        <div className="reveal mt-8 grid max-w-3xl gap-5" style={delay(120)}>
          <p className="lede">
            If you asked what I do when I have time, the honest answer is that I read, I listen, and I think through problems. Most of my
            interests come back to a few questions: how people make decisions, why they value what they value, and what it takes to build
            something that lasts.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <div className="case-grid items-start">
          <nav aria-label="Interests" className="reveal hidden md:sticky md:top-28 md:grid md:gap-3">
            <p className="eyebrow">In this page</p>
            <ul className="grid gap-2 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}><a className="no-underline hover:underline" href={`#${s.id}`}>{s.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-24">
            {/* Classical music */}
            <section id="classical" className="grid scroll-mt-28 gap-12">
              <div className="reveal grid gap-5">
                <p className="eyebrow">Classical music</p>
                <h2 className="display-md font-serif [text-wrap:balance]">Music I return to, <span className="italic">in order.</span></h2>
                <div className="essay max-w-3xl">
                  <p>
                    I prefer classical music, and I listen across genres too. I do not think any style ranks above another. My research
                    paper on that question, <Link className="card-link" href="/research/no-music-is-inferior">No Music Is Inferior</Link>,
                    explains the reasoning.
                  </p>
                </div>
              </div>

              {/* 1. Mozart: favourite, given prominence */}
              <article className="reveal grid gap-8 rounded-3xl bg-ink p-7 text-background md:p-14" aria-labelledby="mozart-title">
                <div className="grid gap-4">
                  <p className="text-[0.7rem] uppercase tracking-[0.22em] text-background/70">1 · My favorite</p>
                  <h3 id="mozart-title" className="text-background font-serif text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] [text-wrap:balance]">
                    Wolfgang Amadeus Mozart, <span className="italic">Requiem in D minor, K. 626</span>
                  </h3>
                </div>
                <div className="grid gap-5 text-[1.05rem] leading-[1.75] text-background/85 md:max-w-3xl">
                  <p>
                    In 1791, Count Franz von Walsegg made an anonymous commission for a memorial Mass for his wife. Mozart died before he
                    finished the work, and Franz Xaver Süssmayr completed the version most often performed today.
                  </p>
                  <p>
                    The piece combines emotional intensity, sorrow, reflection and consolation. For the historical background, I rely on the Austrian National Library’s account of the Requiem.
                  </p>
                  <p>
                    <a
                      className="underline underline-offset-4 hover:no-underline"
                      href="https://www.onb.ac.at/en/departments/department-of-music/200-years-of-the-department-of-music/mozarts-requiem-spitzenobjekt-der-musiksammlung"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Austrian National Library: Mozart’s Requiem
                    </a>
                  </p>
                </div>
              </article>

              {/* 2. Holst */}
              <article className="reveal grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-14" aria-labelledby="holst-title">
                <div className="grid content-start gap-3">
                  <p className="meta">2 · Favorite selection</p>
                  <h3 id="holst-title" className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight">Gustav Holst, <span className="italic">Brook Green Suite</span></h3>
                  <ol className="clean mt-3 grid gap-2 text-charcoal">
                    <li>I. Prelude</li>
                    <li>II. Air</li>
                    <li>III. Dance</li>
                  </ol>
                </div>
                <div className="essay">
                  <p>
                    Holst composed the suite in 1933 for the junior orchestra at St Paul’s Girls’ School. I listen to all three movements as
                    one piece. The suite is lyrical and light, and it has energy and movement.
                  </p>
                </div>
              </article>

              {/* 3. Bach */}
              <article className="reveal grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-14" aria-labelledby="bach-title">
                <div className="grid content-start gap-3">
                  <p className="meta">3 · Third favorite</p>
                  <h3 id="bach-title" className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight">Johann Sebastian Bach, <span className="italic">Cello Suite No. 1 in G Major, BWV 1007</span></h3>
                  <p className="role">Prelude</p>
                </div>
                <div className="essay">
                  <p>
                    The Prelude has a flowing structure that is clear and expressively simple. A single instrument can create a rich sense of movement and atmosphere.
                  </p>
                </div>
              </article>
            </section>

            {/* Reading */}
            <section id="reading" className="grid scroll-mt-28 gap-10">
              <div className="reveal grid gap-5">
                <p className="eyebrow">Reading</p>
                <h2 className="display-md font-serif [text-wrap:balance]">Books that help me <span className="italic">understand people.</span></h2>
                <div className="essay max-w-3xl">
                  <p>
                    I am curious by nature, and I read to build a deeper understanding of life, money, psychology, leadership and
                    decision-making. I am always looking for the next book that changes how I see something. These three have stayed with me.
                  </p>
                </div>
              </div>
              <ul className="grid gap-6 md:grid-cols-3">
                {BOOKS.map((book, i) => (
                  <li key={book.title} className="reveal card grid list-none content-start gap-4" style={delay(i * 100)}>
                    <p className="meta">{book.author}</p>
                    <h3 className="font-serif text-[1.8rem] leading-tight">{book.title}</h3>
                    <p className="text-charcoal leading-relaxed">{book.reflection}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Chess */}
            <section id="chess" className="reveal grid scroll-mt-28 gap-5">
              <p className="eyebrow">Chess</p>
              <h2 className="display-md font-serif [text-wrap:balance]">Thinking several moves <span className="italic">ahead.</span></h2>
              <div className="essay max-w-3xl">
                <p>
                  I learned chess by watching others play. I then played through my freshman year, and I recently returned to the game. What
                  keeps me coming back is the strategic thinking: weighing a position, planning ahead and recognizing patterns I have seen
                  before. The game also asks for patience, and it teaches you to learn from your mistakes rather than repeat them.
                </p>
                <p>
                  My title is Arena Candidate Master (ACM). Chess is a pastime I enjoy for its own sake. It is not one of my technology projects.
                </p>
              </div>
            </section>

            {/* Menswear */}
            <section id="menswear" className="reveal grid scroll-mt-28 gap-5">
              <p className="eyebrow">Menswear and brands</p>
              <h2 className="display-md font-serif [text-wrap:balance]">How a brand is <span className="italic">built, and defended.</span></h2>
              <div className="essay max-w-3xl">
                <p>
                  I got into menswear recently, which led me to study how Ralph Lauren was built and how its name is protected. That question
                  became a research paper with a finance angle, covering the company’s family ownership and its counterfeit cases.
                </p>
              </div>
              <p>
                <Link className="card-link" href="/research/ralph-lauren-history-family-leadership-counterfeits">Read the Ralph Lauren paper</Link>
              </p>
            </section>

            {/* Culture */}
            <section id="culture" className="reveal grid scroll-mt-28 gap-5">
              <p className="eyebrow">Travel and culture</p>
              <h2 className="display-md font-serif [text-wrap:balance]">Other ways of <span className="italic">living and thinking.</span></h2>
              <div className="essay max-w-3xl">
                <p>
                  I have a real appreciation for Asian cultures, their traditions, their history and their different ways of life. Each one
                  carries a way of seeing family, work, time and respect that is worth understanding on its own terms.
                </p>
                <p>
                  International perspectives shape my curiosity about people, and they shape my understanding of business too. My long-term
                  aim is a career in global real estate and private equity, and that work depends on understanding how people in different
                  markets live, buy and decide.
                </p>
              </div>
            </section>
          </div>
        </div>
        <p className="lede reveal mt-24 max-w-3xl">I am still learning, challenging myself and discovering what I can build next.</p>
      </section>
    </main>
  );
}
