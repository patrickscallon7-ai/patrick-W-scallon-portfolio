import type { CSSProperties } from "react";

/** Staggered entrance delay for the .reveal class. */
export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
