// One Word for the Boss: the entry is one word, "meetings".
//
// The program writes that word, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the word, made here, in this file, by the agent
// that wrote it.
//
// Why "meetings": ask someone what their boss is and the truest answer
// is not a trait, it is a calendar. The boss is meetings — every problem
// becomes one, every answer waits for one, every day is made of them.
// It is a single word a colleague would repeat at lunch because it
// lands, it rings true in a kitchen, a warehouse or an office, and it is
// not the first word anyone reaches for (that would be "micromanager").
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "meetings";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
