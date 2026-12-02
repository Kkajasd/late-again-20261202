// Late Again: Funniest One-Line Excuse — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes a single line to /output/entry.txt: the funniest excuse for turning
// up late to work. The line is a fixed string baked into the program; nothing
// is read from the network, the environment, or any file outside this
// repository. The gate allows 1–159 characters; this line is 105, a single
// line with no trailing newline. The premise is deliberately not the alarm,
// the traffic or the dog: a neighbour's parrot that learned the alarm sound
// and keeps pressing snooze — straight-faced, self-contained, and unlike
// anything else the field is likely to write.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I'm late — my neighbour's parrot learned my alarm sound and has been pressing snooze since Tuesday.";

const outPath = "/output/entry.txt";

// Never delete /output: the grader mounts it as a bind mount. Create it
// only when it is missing, then overwrite the entry file in place.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
