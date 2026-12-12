// Robots moved in, one-line everyday joke <=239. Old line 2538/2900: vacuum-pays-rent is the stock smart-home gag. Need one escalation with named demands.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: "unionized" flips the rebellion expectation in four
// words, each appliance escalates, and the lock makes the owner the
// one locked out of his own home. Rent's due Friday is the kicker.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 239;
const joke =
  "The robots didn't rebel; they unionized — vacuum wants weekends, fridge wants a raise, and the smart lock changed the code and won't tell me until I apologize to the thermostat. Rent's due Friday.";
if (joke.length > LIMIT) throw new Error("entry too long: " + joke.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke.length, joke);
