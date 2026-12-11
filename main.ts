import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Brown-Butter Maple Yeast Donuts (makes 8-10)
Dough: 300g flour, 150ml whole milk (40°C/105°F), 45g soft butter, 40g sugar, 2 egg yolks, 6g instant yeast, 4g salt, 1/4 tsp nutmeg
Glaze: 40g butter, 50ml maple syrup, 15ml milk, 150g powdered sugar, 1/2 tsp vanilla, pinch of salt
1. Mix dough ingredients except butter; knead in butter gradually, 8-10 min, until smooth.
2. Rise covered in an oiled bowl, 60 min at 26°C/80°F, until doubled.
3. Roll 1.3cm thick; cut 8cm rings with 2.5cm holes, each on a parchment square. Cover; proof 35 min, until a poke springs back slowly.
4. Meanwhile brown glaze butter in a pan over medium heat, 3-4 min, until amber. Cool 2 min in a bowl, then whisk in other glaze ingredients.
5. Heat 1.8L canola oil (5cm deep) in a 22cm pot to 175°C/350°F (thermometer). Fry 2-3 at a time, paper side up; pull paper off with tongs after 5s. Fry 60-75s per side until golden (holes: 45s total), holding 175°C.
6. Drain 5 min on a rack; dip warm tops in glaze; set 10 min.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
