import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I missed the deadline: I kept polishing the last 10% to avoid admitting the first 90% took longer than I promised. It is done now, and next time I will flag a delay early instead of secretly hoping to catch up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
