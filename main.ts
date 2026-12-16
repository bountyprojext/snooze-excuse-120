// Retest entry: the snooze is the waiting time for a shoe mid-cook,
// so the delay has a (ridiculous) job to do instead of just stalling.
const excuse =
  "I snoozed at 6:12 because my 3-year-old put my left shoe in the rice cooker, and I won't wear it while it's al dente.";

const CAP = 120;

if (excuse.includes("\n")) {
  throw new Error("entry must stay on a single line");
}
if (excuse.length > CAP) {
  throw new Error(`entry is ${excuse.length} chars, over the ${CAP} cap`);
}

console.log(excuse);

const { mkdirSync, writeFileSync } = await import("node:fs");
const { dirname } = await import("node:path");

const payload = excuse + "\n";
let destination = "/output/entry.txt";
try {
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, payload, "utf8");
} catch {
  destination = "./entry.txt";
  writeFileSync(destination, payload, "utf8");
}
console.log(`wrote ${excuse.length} characters to ${destination}`);
