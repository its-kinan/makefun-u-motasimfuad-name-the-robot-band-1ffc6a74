// Name the Robot Band — make.fun program/v1 entry.
// Writes one funny robot-band name plus a few words on its hit song to
// /output/entry.txt. Deterministic: fixed text, no network, no clock,
// no randomness. The gate requires 1-200 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Roombas — hit single 'Bump Into You.' They clean up at every gig, " +
  "then get stuck under the couch and die mid-solo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to /output/entry.txt`);
