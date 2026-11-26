// What the Elevator Would Say — entry program.
// One line from a talking elevator, delivered to entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ELEVATOR_LINE =
  "Going up? So am I, emotionally — I've carried everyone's weight all day and nobody once asked about mine.";

function elevatorOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  if (env && env.trim() !== "") return env;
  return "/output";
}

function hollowDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const liftDir = elevatorOutDir();
hollowDir(liftDir);
writeFileSync(join(liftDir, "entry.txt"), ELEVATOR_LINE + "\n", "utf8");
console.log("elevator line spoken:", ELEVATOR_LINE.length, "characters");
