// Gold or Bitcoin: One Line, One Year Out
// Writes a single-line pick — gold or Bitcoin as the better store of
// value a year from today — with the reason, to /output/entry.txt.
//
// The line is built from three parts so each one can be checked on its
// own: the pick, the contrast that carries the argument, and the
// punchline that lands it. The gate (UTF-8 text, 1 to 140 characters,
// one line, not only whitespace) is enforced before anything is written,
// so a bad line fails loudly here instead of failing the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const SEGMENTS = [
  { text: "Bitcoin", separator: ": " },
  {
    text:
      "gold's supply grows ~1.5% a year from new mines; " +
      "Bitcoin's is capped at 21M",
    separator: " — ",
  },
  { text: "auditable scarcity beats scarcity you can dig up.", separator: "" },
];

function assemble(segments: { text: string; separator: string }[]): string {
  let line = "";
  for (const [index, segment] of segments.entries()) {
    line += segment.text;
    if (index < segments.length - 1) line += segment.separator;
  }
  return line;
}

function checkGate(line: string, maxChars: number): string {
  const chars = [...line].length;
  if (chars < 1 || chars > maxChars) {
    throw new Error(`entry length ${chars} outside 1-${maxChars} characters`);
  }
  if (!line.trim() || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return line;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), checkGate(assemble(SEGMENTS), MAX_CHARS), "utf8");
