// Luxury Vanilla Coffee Room Scent Recipe (program/v1, gate 1-800 chars)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Velvet Espresso simmer-pot room scent (room-only; not skin/drinking): 750ml water, 25g coarse dark-roast coffee, 2 split vanilla pods (6g, seeds in), 8g cacao nibs, 10g chopped dried figs, 3g cinnamon stick, 0.6g cracked cardamom (2 pods), 5g orange peel (no pith), 5g dark brown sugar. Put all in a 1.5-litre heavy pan, mark start level, stir, heat to 85°C (first steam), never boil; hold 80–85°C uncovered, lowest heat, 90 minutes max, topping up to the mark every 30—stop if below half or scorched; set a timer, never unattended, ventilate. Discard after cooling, do not reuse; keep from children/pets. Scent: plush vanilla leads, deep espresso follows, fig/cacao round the edges, cinnamon-cardamom glow beneath, orange lifts the finish—quiet luxury café, balanced, never burnt/syrupy.";

const REQUIRED = ["room-only", "not skin", "vanilla", "coffee"];
const FORBIDDEN = ["ethanol", "isopropyl", "vodka", "apply to skin"];

function assertWords(lower: string, words: string[], present: boolean): void {
  for (const w of words)
    if (lower.includes(w) !== present)
      throw new Error(present ? `missing ${w}` : `unsafe ${w}`);
}

function validate(text: string): number {
  const chars = [...text].length;
  if (!text.trim() || chars < 1 || chars > 800) throw new Error(`gate: ${chars}`);
  const lower = text.toLowerCase();
  assertWords(lower, REQUIRED, true);
  assertWords(lower, FORBIDDEN, false);
  return chars;
}

function emit(text: string): void {
  const chars = validate(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  console.log(`entry.txt written: ${chars} chars`);
}

emit(ENTRY);
