// The robots moved in: a one-line joke about everyday life.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The robots didn't take over; they just started finishing my sentences, " +
  "watering my plants and judging my screen time — honestly, the vacuum pays rent now.";
if (joke.length > 239) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke.length, joke);
