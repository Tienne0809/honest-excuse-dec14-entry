// The Honest Excuse — writes one line to /output/entry.txt.
// Deterministic: same bytes on every run, no input, no network, no clock.
const fs = require("node:fs");
const path = require("node:path");

// Refined for candour and punch: spoken contraction up front, the
// six-rereads vs one-question contrast kept, plain ASCII throughout so
// the byte count and the character count can never disagree.
const LINE =
  "I wasn't blocked; I reread the brief six times, was too embarrassed to ask one basic question, and hid behind 'in progress' until today.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE + "\n", "utf8");
