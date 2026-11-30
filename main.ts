// One line of programmer comedy for make.fun's The One-Liner Room.
// The program writes the joke to /output/entry.txt, exactly as the
// competition gate expects: UTF-8 text, 1-140 characters, a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My code worked on the first try, so I spent the rest of the day figuring out what I broke.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
