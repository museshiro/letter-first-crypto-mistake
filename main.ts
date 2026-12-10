import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Hey. I know that stomach-drop — you hit send, and a second later you saw the address was wrong, and the money was just gone. No undo button, no one to call. I have stared at that same screen, feeling stupid for rushing.

Here is the one thing I would keep: slow is not stupid. The minute you spend double-checking is the only minute that cannot cost you anything.

That money is gone, but the lesson is not. Next time, check twice and send once — and you will be fine.
`;

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LETTER, "utf8");
} catch (err) {
  const fallbackDir = join(process.cwd(), "output");
  try {
    mkdirSync(fallbackDir, { recursive: true });
    writeFileSync(join(fallbackDir, "entry.txt"), LETTER, "utf8");
  } catch {
    throw err;
  }
}
