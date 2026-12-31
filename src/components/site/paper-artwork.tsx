/**
 * Typographic artwork for each paper. Decorative only: it carries no imagery
 * the site does not own and is hidden from assistive technology.
 */

// Deterministic pseudo-random value in [0, 1), so server and client render the same marks.
const unit = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function ScoreArt() {
  const cols = 60;
  const rows = 18;
  const marks: { x: number; y: number; r: number; o: number }[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = row * cols + col;
      const wave = Math.sin((col / cols) * Math.PI * 4 + row * 0.35) * 0.5 + 0.5;
      marks.push({
        x: 10 + col * 9.6,
        y: 14 + row * 12.4,
        r: 0.9 + wave * 2.6 * (0.55 + unit(i) * 0.45),
        o: 0.25 + wave * 0.6,
      });
    }
  }
  return (
    <svg viewBox="0 0 590 240" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <rect width="590" height="240" fill="#f6f4ef" />
      {marks.map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r={m.r} fill="#0d0d0d" opacity={m.o} />
      ))}
    </svg>
  );
}

function LedgerArt() {
  const rows = [
    { figure: "1967", note: "The first tie line, shown in a single drawer of showroom space." },
    { figure: "85%", note: "Share of votes held through Class B shares, per the 2025 proxy statement." },
    { figure: "36%", note: "Share of economic ownership held through Class B shares." },
  ];
  return (
    <div aria-hidden="true" className="grid h-full content-between gap-6 bg-ink p-6 text-background md:p-8">
      <p className="text-[0.7rem] uppercase tracking-[0.22em] text-background/70">Family control, in figures</p>
      <ul className="grid gap-0">
        {rows.map((r) => (
          <li key={r.figure} className="grid grid-cols-[minmax(0,auto)_1fr] items-baseline gap-5 border-t border-background/20 py-4 last:border-b">
            <span className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none">{r.figure}</span>
            <span className="text-sm leading-snug text-background/70">{r.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PaperArtwork({ kind, className = "" }: { kind: "score" | "ledger"; className?: string }) {
  return <div className={`overflow-hidden rounded-2xl border border-line ${className}`}>{kind === "score" ? <ScoreArt /> : <LedgerArt />}</div>;
}
