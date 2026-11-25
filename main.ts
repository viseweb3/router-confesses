// The Router Confesses — one line, at most 200 characters, in which a home
// Wi-Fi router excuses itself for dropping the connection at the exact
// moment a movie reaches its climax.
// Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I saw the killer's face and all my lights went out. Even a router needs a minute to process a twist like that.";

// The bounty caps the line at 200 characters; refuse to emit an over-long one.
if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
