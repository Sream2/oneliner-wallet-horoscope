import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wallet Horoscopes for Next Week — make.fun entry. Writes the entry text deterministically.
const text = "Friday brings clarity: the coin you mocked is up 400%. The coin you bought is a group chat.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
