import { mkdirSync, writeFileSync } from "node:fs";

// One line, one scene: a boy, a spoon, a fixed chain, a steady ride.
const line =
  "At dusk, twelve-year-old Rizky fixed his snapped bike chain with a spoon from his mother's kitchen, then rode past his friends down the alley without a single wobble.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
