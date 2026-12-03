// Fridge Raid Breakfast: writes one 10-minute, high-protein student breakfast
// recipe to /output/entry.txt. Node 22, stdlib only, no network, no secrets.
// The recipe text is the entry: a catchy name, amounts for every ingredient,
// numbered steps in order, and an honest protein figure per serving.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `Golden Fridge-Raid Scramble

A diner-style breakfast from whatever the fridge holds, on the table in 10 minutes, in one pan.

Ingredients (1 serving):
- 2 eggs
- 100 g Greek yogurt
- 2 slices bread
- 80 g frozen mixed veg
- 30 g grated cheddar
- 1 tsp butter or oil
- A pinch of salt and pepper, 1/2 tsp paprika

Steps:
1. Toast the bread and set it aside.
2. Melt the butter in a pan over medium heat. Tip in the frozen veg and cook 2 minutes until soft.
3. Beat the eggs with half the yogurt, the salt, pepper and paprika.
4. Pour the eggs into the pan. Stir slowly for 2 minutes until just set and creamy, then fold in the cheddar.
5. Pile the scramble onto the toast, spoon the rest of the yogurt on top and eat hot.

Protein: about 36 g per serving. Time: 10 minutes. Washing up: one pan.`;

// Gate: the scorer needs UTF-8 text of 1 to 1000 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: what we wrote must be byte-identical to the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry");
}
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
