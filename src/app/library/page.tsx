import type { Metadata } from "next";
import { delay } from "@/lib/style";
import { LIBRARY } from "@/data/site";

export const metadata: Metadata = {
  title: "Library | Patrick Scallon",
  description: "Sources and references behind Patrick Scallon’s research papers.",
};

export default function LibraryPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Library</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Sources behind my <span className="serif-italic">research.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          The works my papers cite, grouped by paper. Company-published material shows one side, and I say so in the papers.
        </p>
      </section>
      {LIBRARY.map((group, i) => (
        <section key={group.paper} className="wrap section">
          <div className="case-grid">
            <div className="reveal" style={delay(i * 80)}>
              <p className="eyebrow">{i === 0 ? "Paper one" : "Paper two"}</p>
              <h2 className="display-md mt-3 text-[clamp(1.8rem,3vw,2.5rem)]">{group.paper}</h2>
            </div>
            <ul className="clean reveal" style={delay(i * 80 + 100)}>
              {group.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </main>
  );
}
