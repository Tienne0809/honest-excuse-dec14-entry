// The Honest Excuse — one line, written to /output/entry.txt.
// Deterministic: identical bytes every run; no input, network, or clock.
const fs = require("node:fs");
const path = require("node:path");

// The joke is the estimate: planned by an imaginary, distraction-proof
// self, executed by the real one. Plain ASCII, so characters and bytes
// agree, and the apology lands before the punchline finishes.
const LINE =
  "Sorry, I missed it: I estimated like the version of me who never gets distracted, then spent two days being the version who does; the realistic me is finishing it now.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
