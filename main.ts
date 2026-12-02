import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pound, One Perfect Banana Cake

Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar until pale and fluffy, 4 minutes. Beat in 1 lb (454 g) eggs, one at a time. Mash 1 lb (454 g) very ripe bananas, skins black, and stir in with 1 tsp vanilla. Fold in 1 lb (454 g) plain flour, 1 tsp baking powder and a pinch of salt until just combined, never overmix. Spoon into a greased 9-inch (23 cm) round tin. Bake at 350F (175C) for 55-60 minutes until golden, risen and springy when pressed, and a skewer comes out clean. Cool 10 minutes in the tin, then turn out. Slice warm: tender golden crumb, caramel-sweet banana in every bite, edges faintly crisp.

Variations: fold in dark chocolate chips and chopped walnuts; or swirl cinnamon and honey through the batter for a spiced loaf.

Tips: black-skinned bananas keep the crumb moist and make the banana flavour sing. Weigh the flour on scales, never scoop, so the cake rises evenly. Do not open the oven before 45 minutes, or the centre will sink.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the competition requires a non-empty recipe of at most 1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
