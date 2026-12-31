/**
 * PDF preview and download for a research paper or credential. Each button is a
 * plain link, so it works without JavaScript.
 */
export default function PdfPanel({ src, title, id = "pdf-preview" }: { src: string; title: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-5 scroll-mt-28">
      <h2 id={`${id}-title`} className="font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight">
        The paper, <span className="italic">as published.</span>
      </h2>
      <div className="btn-row">
        <a className="btn btn-solid" href={`${src}#view=FitH`} target="_blank" rel="noopener noreferrer">
          Open PDF in a new tab
        </a>
        <a className="btn" href={src} download>
          Download PDF
        </a>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <iframe
          src={`${src}#view=FitH`}
          title={`Preview of ${title}`}
          className="block h-[68vh] min-h-[460px] w-full max-w-full"
          loading="lazy"
        />
      </div>
      <p className="meta">If the preview does not load in your browser, use Open PDF in a new tab or Download PDF.</p>
    </section>
  );
}
