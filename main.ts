import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Midnight Ember Toast",
  "1 thick slice sourdough; 1 tsp butter, 1 tbsp peanut butter, 1 tsp honey, a pinch of chili flakes.",
  "Toast the bread until deep golden with crisp edges.",
  "Melt the butter in a small pan over low heat for 20 seconds, until it smells nutty, then brush it over the toast.",
  "Spread the peanut butter while hot so it turns glossy, drizzle with honey, and scatter the chili flakes.",
  "Wait 30 seconds for the topping to settle, then bite: shattering crust, molten peanut butter, sweet heat.",
].join("\n") + "\n";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
