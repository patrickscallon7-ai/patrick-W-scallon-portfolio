import type { Metadata } from "next";
import Link from "next/link";
import { delay } from "@/lib/style";
import { PAPERS } from "@/data/research";
import { config } from "@/data/config";
import PaperArtwork from "@/components/site/paper-artwork";

export const metadata: Metadata = {
  title: "Research and publications | Patrick Scallon",
  description:
    "Two independent research papers by Patrick Scallon, working papers rather than peer-reviewed publications: one on music taste, one on Ralph Lauren.",
};

export default function ResearchPage() {
  const timeline = [...PAPERS].sort((a, b) => a.sortDate.localeCompare(b.sortDate));
  return (
    <main id="main">
      <section className="wrap page-top">
        <p className="eyebrow reveal">Research and publications</p>
        <h1 className="display-lg reveal mt-4 font-serif" style={delay(60)}>
          Working <span className="italic">papers.</span>
        </h1>
        <p className="lede reveal mt-6 max-w-3xl" style={delay(120)}>
          Two independent research papers. Both are working papers, not peer-reviewed publications. Each one has its own reading page,
          with the research question, methodology, findings, limitations and relevance, and the original PDF to preview or download.
        </p>
      </section>

      <section className="wrap section" aria-labelledby="index-title">
        <h2 id="index-title" className="eyebrow reveal">Index</h2>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {PAPERS.map((paper, i) => (
            <li key={paper.slug} className="reveal grid gap-8 py-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-14" style={delay(i * 100)}>
              <div className="grid gap-5">
                <p className="meta flex flex-wrap gap-x-4 gap-y-1">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{paper.category}</span>
                  <span>{paper.date}</span>
                </p>
                <h2 className="font-serif text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.04] [text-wrap:balance]">
                  <Link href={`/research/${paper.slug}`} className="no-underline hover:underline underline-offset-8">
                    {paper.title}
                  </Link>
                </h2>
                <p className="text-charcoal leading-relaxed">{paper.abstract}</p>
                <p className="meta">{paper.status}</p>
                <div className="btn-row">
                  <Link className="btn btn-solid" href={`/research/${paper.slug}`}>Read the paper</Link>
                  <a className="btn" href={`/research/${paper.slug}#pdf-preview`}>Preview PDF</a>
                  <a className="btn" href={paper.pdf} download>Download PDF</a>
                </div>
                {paper.playlist && (
                  <div className="btn-row">
                    <a className="card-link" href={config.researchPlaylistUrl} target="_blank" rel="noopener noreferrer">
                      Explore the Research Playlist
                    </a>
                  </div>
                )}
              </div>
              <Link href={`/research/${paper.slug}`} aria-label={`Read ${paper.title}`} className="block">
                <PaperArtwork kind={paper.artwork} />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section" aria-labelledby="timeline-title">
        <div className="case-grid">
          <div className="reveal">
            <h2 id="timeline-title" className="eyebrow">Publication timeline</h2>
            <p className="lede mt-5 max-w-md">Dated as written, in order.</p>
          </div>
          <ol className="reveal grid gap-0 divide-y divide-line border-y border-line" style={delay(120)}>
            {timeline.map((paper) => (
              <li key={paper.slug} className="grid gap-1 py-5 md:grid-cols-[minmax(0,200px)_1fr] md:gap-8">
                <span className="font-serif text-[1.4rem] leading-tight">{paper.date}</span>
                <span>
                  <Link href={`/research/${paper.slug}`} className="no-underline hover:underline underline-offset-4">{paper.title}</Link>
                  <span className="meta mt-1 block">{paper.category} · Working paper, not peer-reviewed</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
