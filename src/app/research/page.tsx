import type { Metadata } from "next";
import { delay } from "@/lib/style";
import { PAPERS } from "@/data/site";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Research | Patrick Scallon",
  description: "Research papers by Patrick Scallon on finance and on taste in music.",
};

export default function ResearchPage() {
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Research</p>
        <h1 className="display-lg reveal mt-4" style={delay(60)}>
          Papers and <span className="serif-italic">working notes.</span>
        </h1>
        <p className="lede reveal mt-5" style={delay(120)}>
          Two papers written in December 2026. One looks at a family-controlled company through a finance lens, and the other argues that no
          musical taste is inherently inferior.
        </p>
      </section>
      <section className="wrap section">
        <div className="grid-2">
          {PAPERS.map((paper, i) => (
            <article key={paper.slug} className="card reveal" style={delay(i * 120)}>
              <p className="kicker">{paper.kicker}</p>
              <h2 className="text-[1.5rem]">{paper.title}</h2>
              <p>{paper.summary}</p>
              <h3 className="eyebrow mt-2">Key findings</h3>
              <ul className="clean">
                {paper.findings.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {paper.note && <p className="notice">{paper.note}</p>}
              {paper.playlist && (
                <div className="btn-row mt-auto">
                  <a className="btn" href={config.researchPlaylistUrl} target="_blank" rel="noopener noreferrer">
                    Listen to the playlist
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
