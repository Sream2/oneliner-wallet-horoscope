/**
 * Entry for "Wallet Horoscopes for Next Week".
 * Emits the horoscope text into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast = [
  "Friday brings clarity:",
  "the coin you mocked is up 400%.",
  "The coin you bought is a group chat.",
].join(" ");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${forecast}\n`, "utf8");
process.stdout.write(`entry.txt written (${forecast.length} characters)\n`);
