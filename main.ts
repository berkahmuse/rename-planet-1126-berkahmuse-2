import { mkdirSync, writeFileSync } from "node:fs";

// Rename the Planet — entry for @berkahmuse-2.
// Deterministic: no network, no randomness, no secrets, no clock.
// Writes the one-line entry to /output/entry.txt (91 characters, gate is 1-200).
// Why it earns the name: Mercury is the smallest planet, orbits closest
// to the Sun ("the boss"), and is literally shrinking as its core cools —
// an intern grinding next to the boss while getting smaller on the job.
const ENTRY =
  "Mercury → The Intern: smallest planet, closest to the boss, and still shrinking on the job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
