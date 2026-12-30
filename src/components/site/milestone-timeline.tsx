"use client";

import { useState, type KeyboardEvent } from "react";
import { MILESTONES } from "@/data/site";

/**
 * Interactive milestone timeline. Tabs, arrow buttons and the arrow keys all
 * change the selected milestone. Vertical position in the chart is illustrative
 * ordering only; it does not measure revenue, income or performance.
 */
export default function MilestoneTimeline() {
  const [index, setIndex] = useState(0);
  const total = MILESTONES.length;
  const milestone = MILESTONES[index];

  const width = 640;
  const height = 150;
  const pad = 24;
  const points = MILESTONES.map((m, i) => ({
    x: pad + (i / (total - 1)) * (width - pad * 2),
    y: height - pad - m.level * (height - pad * 2),
  }));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const go = (next: number) => setIndex((next + total) % total);

  const onTabsKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  };

  return (
    <div className="card reveal gap-6 p-5 md:p-8" id="timeline">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="meta">Select a milestone to inspect it</p>
        <div className="flex items-center gap-2">
          <span className="meta" aria-live="polite">{index + 1} / {total}</span>
          <button type="button" className="btn min-h-9 px-3" onClick={() => go(index - 1)} aria-label="Previous milestone">&larr;</button>
          <button type="button" className="btn min-h-9 px-3" onClick={() => go(index + 1)} aria-label="Next milestone">&rarr;</button>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="presentation" aria-hidden="true" focusable="false">
        <line x1={pad} x2={width - pad} y1={height - pad} y2={height - pad} stroke="rgba(13,13,13,0.14)" />
        <path d={path} fill="none" stroke="#0d0d0d" strokeWidth={1.5} strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle
            key={MILESTONES[i].title}
            cx={p.x}
            cy={p.y}
            r={i === index ? 7 : 4}
            fill={i === index ? "#0d0d0d" : "#f6f4ef"}
            stroke="#0d0d0d"
            strokeWidth={1.5}
          />
        ))}
      </svg>

      <div role="tablist" aria-label="Milestones" className="flex gap-2 overflow-x-auto pb-1" onKeyDown={onTabsKey}>
        {MILESTONES.map((m, i) => {
          const selected = i === index;
          return (
            <button
              key={m.title}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${selected ? "border-ink bg-ink text-background" : "border-line text-charcoal hover:border-ink"}`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <div id="tl-panel" role="tabpanel" aria-live="polite" className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="grid gap-2">
          <p className="eyebrow">Milestone {index + 1} of {total}</p>
          <p className="meta">{milestone.meta}</p>
          <h3 className="text-[1.5rem]">{milestone.title}</h3>
          <p className="role">{milestone.role}</p>
          <p className="text-charcoal">{milestone.body}</p>
        </div>
        <div className="grid content-start gap-3">
          <p className="eyebrow">Key highlights</p>
          <ul className="clean">
            {milestone.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="notice">Vertical position is illustrative. It shows progression through milestones and does not measure revenue, income or financial performance.</p>
    </div>
  );
}
