import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { delay } from "@/lib/style";
import { PAPERS, RESEARCH_STATUS } from "@/data/research";
import { config } from "@/data/config";
import PaperArtwork from "@/components/site/paper-artwork";
import PdfPanel from "@/components/site/pdf-panel";

type Params = { slug: string };

export function generateStaticParams() {
  return PAPERS.map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const paper = PAPERS.find((p) => p.slug === slug);
  if (!paper) return { title: "Research | Patrick Scallon" };
  return {
    title: `${paper.title} | Patrick Scallon`,
    description: paper.abstract,
    authors: [{ name: "Patrick Scallon" }],
    openGraph: { type: "article", title: paper.title, description: paper.abstract, publishedTime: paper.sortDate, authors: ["Patrick Scallon"] },
    other: {
      citation_title: paper.title,
      citation_author: "Patrick Scallon",
      citation_publication_date: paper.sortDate.replace(/-/g, "/"),
      citation_online_date: paper.sortDate.replace(/-/g, "/"),
      citation_pdf_url: `https://patrick-w-scallon-portfolio.vercel.app${paper.pdf}`,
    },
  };
}

const SECTIONS = [
  { id: "question", label: "Research question" },
  { id: "motivation", label: "Motivation" },
  { id: "methodology", label: "Methodology" },
  { id: "findings", label: "Findings" },
  { id: "limitations", label: "Limitations" },
  { id: "relevance", label: "Relevance" },
  { id: "pdf-preview", label: "The PDF" },
] as const;

export default async function ResearchPaperPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const paper = PAPERS.find((p) => p.slug === slug);
  if (!paper) notFound();

  const heading = (text: string) => (
    <h2 className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight [text-wrap:balance]">{text}</h2>
  );

  return (
    <main id="main">
      <article className="wrap page-top">
        <Link href="/research" className="meta no-underline hover:underline">&larr; All research</Link>

        <header className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-12">
          <div className="grid gap-6">
            <p className="eyebrow reveal" style={delay(40)}>{paper.category} · {paper.date}</p>
            <h1 className="reveal font-serif text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[1.02] [text-wrap:balance]" style={delay(80)}>
              {paper.title}
            </h1>
            <p className="meta reveal" style={delay(120)}>{RESEARCH_STATUS}</p>
            <p className="lede reveal" style={delay(160)}>{paper.abstract}</p>
            <div className="btn-row reveal" style={delay(200)}>
              {paper.playlist && (
                <a className="btn btn-solid" href={config.researchPlaylistUrl} target="_blank" rel="noopener noreferrer">
                  Explore the Research Playlist
                </a>
              )}
              <a className="btn" href="#pdf-preview">Preview PDF</a>
              <a className="btn" href={paper.pdf} download>Download PDF</a>
            </div>
          </div>
          <div className="reveal" style={delay(240)}>
            <PaperArtwork kind={paper.artwork} />
          </div>
        </header>

        <div className="case-grid mt-20 items-start">
          <nav aria-label="On this page" className="reveal hidden md:sticky md:top-28 md:grid md:gap-3">
            <p className="eyebrow">On this page</p>
            <ul className="grid gap-2 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}><a className="no-underline hover:underline" href={`#${s.id}`}>{s.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-20">
            <section id="question" className="reveal grid scroll-mt-28 gap-5">
              {heading("Research question")}
              <p className="essay text-[1.2rem] leading-relaxed text-foreground">{paper.question}</p>
            </section>

            <section id="motivation" className="reveal grid scroll-mt-28 gap-5">
              {heading("Motivation")}
              <div className="essay"><p>{paper.motivation}</p></div>
            </section>

            <section id="methodology" className="reveal grid scroll-mt-28 gap-5">
              {heading("Methodology")}
              <ol className="clean grid gap-4">
                {paper.methodology.map((m) => <li key={m} className="text-charcoal">{m}</li>)}
              </ol>
            </section>

            <section id="findings" className="reveal grid scroll-mt-28 gap-5">
              {heading("Findings")}
              <ul className="clean grid gap-4">
                {paper.findings.map((f) => <li key={f} className="text-charcoal">{f}</li>)}
              </ul>
            </section>

            <section id="limitations" className="reveal grid scroll-mt-28 gap-5">
              {heading("Limitations")}
              <ul className="clean grid gap-4">
                {paper.limitations.map((l) => <li key={l} className="text-charcoal">{l}</li>)}
              </ul>
            </section>

            <section id="relevance" className="reveal grid scroll-mt-28 gap-5">
              {heading("Relevance")}
              <ul className="clean grid gap-4">
                {paper.relevance.map((r) => <li key={r} className="text-charcoal">{r}</li>)}
              </ul>
            </section>

            <div className="reveal">
              <PdfPanel src={paper.pdf} title={paper.title} />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
