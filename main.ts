import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SOL price call for Saturday 5 December 2026.
// Grounded in live market data at build time (Fri 4 Dec 2026 ~17:58 WIB):
// SOL ~$67.10 (CoinGecko, +4.0% 24h). On Thu 3 Dec SOL wicked down to $62.35
// and closed at $68.76, flushing ~$46M of longs; open interest fell 5.6% and
// funding went neutral, i.e. leverage reset. Today SOL traded $66.59-$69.90
// and is holding above $66.50. The call: the bounce extends toward the
// $69.90 high; it is wrong on a close below $64.50.
const CALL =
  "SOL closes Saturday near $69.50: yesterday's plunge to $62.35 flushed $46M of longs and reset leverage (open interest -5.6%, funding neutral), and buyers defended $66.50, so the bounce extends toward today's $69.90 high. Wrong if SOL closes below $64.50 — that breaks the bounce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");
console.log(CALL);
console.log(`chars: ${CALL.length}`);
