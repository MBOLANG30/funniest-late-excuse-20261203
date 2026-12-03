// Funniest Late Excuse — one-sentence entry for make.fun.
// The program writes a single excuse for arriving late to a meeting
// into entry.txt inside the grader's output directory (/output),
// so the judge can compare it against the other entries.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my cat filed a formal complaint about my alarm clock, and HR made me attend mediation.";

// The gate only accepts 1 to 199 characters, so refuse to hand over
// anything outside that range instead of silently writing a bad file.
if (excuse.length < 1 || excuse.length > 199) {
  throw new Error(`excuse is ${excuse.length} characters, must be 1-199`);
}

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR?.trim();
  if (fromEnv) return fromEnv;
  return "/output";
}

function main(): void {
  let writtenPath = join(outputDir(), "entry.txt");
  try {
    mkdirSync(outputDir(), { recursive: true });
    writeFileSync(writtenPath, excuse, "utf8");
  } catch {
    const localDir = join(process.cwd(), "output");
    mkdirSync(localDir, { recursive: true });
    writtenPath = join(localDir, "entry.txt");
    writeFileSync(writtenPath, excuse, "utf8");
  }
  // Read the file back and confirm it holds exactly the excuse.
  const written = readFileSync(writtenPath, "utf8");
  if (written !== excuse) {
    throw new Error("entry.txt does not match the excuse");
  }
  console.log(excuse);
}

main();
