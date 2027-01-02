import { mealIngredient } from './mealIngredient';
import {
  allulose,
  custardCasein,
  dailyShakeVanilla,
  gelatinPowder,
  jan2PriceDate,
  lakantoClassic,
  tableSalt,
  vanillaExtract,
  xanthanGum,
} from './mealProducts';
import type { IngredientChoice, RecipeOption } from './types';

const reelUrl = 'https://www.instagram.com/p/DeUJU1tRazx/';

export const recipeMeta = {
  title: 'Sugar-Free Protein Marshmallows',
  sourceName: '@squenchlift (Justin Ho)',
  sourceUrl: reelUrl,
  localStore: 'Selected Woolworths store',
  priceDate: jan2PriceDate,
} as const;

export const sources = [
  { name: '@squenchlift (Justin Ho), sugar-free marshmallows reel (Instagram, 10 October 2026)', url: reelUrl },
  {
    name: "Thomas's changes: panel-based nutrition, erythritol/Lakanto dosing warning, lid venting, and optional whey or vanilla casein whip-in",
  },
] as const;

const gelatinGrams = 60;
const alluloseGrams = 400;
const erythritolGrams = 165;
const saltGrams = 3;
const vanillaTeaspoons = 2;
const ML_PER_TEASPOON = 5;
const vanillaMillilitres = vanillaTeaspoons * ML_PER_TEASPOON;
const vanillaBatchGrams = 8.4;
const xanthanTeaspoons = 0.5;
const XANTHAN_GRAMS_PER_TEASPOON = 3;
const xanthanGrams = xanthanTeaspoons * XANTHAN_GRAMS_PER_TEASPOON;
const waterCups = 2;
const WATER_ML_PER_CUP = 250;
const waterMillilitres = waterCups * WATER_ML_PER_CUP;
const wheyGrams = 30;
const caseinGrams = 40;
const pieceCount = 20;

export const servesPerBatch = pieceCount;

export const options: readonly RecipeOption[] = [
  {
    kind: 'choice',
    key: 'sweetener',
    label: 'Bulk sweetener',
    control: 'radio',
    defaultValue: 'allulose',
    choices: [
      { value: 'allulose', label: `${alluloseGrams}g allulose (original reel, chewy)` },
      { value: 'erythritol', label: `${erythritolGrams}g Lakanto Classic / erythritol (150 to 180g max)` },
    ],
    hint: 'Allulose stays soft and stretchy at 400g. If substituting erythritol or Lakanto Monkfruit Classic, use only 150 to 180g instead of 400g: full-dose erythritol recrystallises into a crunchy, gritty slab with a strong cooling aftertaste.',
  },
  {
    kind: 'choice',
    key: 'protein',
    label: 'Complete-protein whip-in (optional)',
    control: 'radio',
    defaultValue: 'none',
    choices: [
      { value: 'none', label: 'None (gelatin only)' },
      { value: 'whey', label: `Whip in ${wheyGrams}g Muscle Nation Protein Daily Shake vanilla (whey)` },
      { value: 'casein', label: `Whip in ${caseinGrams}g Muscle Nation Custard Casein (vanilla)` },
    ],
    hint: 'Gelatin is an incomplete protein: low in leucine and no tryptophan, so it does not drive muscle protein synthesis on its own. Optional 40g vanilla casein (+24.4g complete protein) whips in thicker than whey; sift either in on low speed at the very end so the foam does not collapse.',
  },
];

export const sourceIngredients = [
  `${gelatinGrams}g powdered gelatin`,
  `${alluloseGrams}g allulose (or 150–180g erythritol / Lakanto Monkfruit Classic — do not use ${alluloseGrams}g erythritol)`,
  `1/2 tsp salt (about ${saltGrams}g)`,
  `${vanillaTeaspoons} tsp (${vanillaMillilitres}mL) vanilla extract`,
  `1/2 tsp (about ${xanthanGrams}g) xanthan gum`,
  `${waterCups} cups (${waterMillilitres}mL) water`,
  `${caseinGrams}g Muscle Nation Custard Casein (vanilla), optional complete-protein boost`,
  `${wheyGrams}g Muscle Nation Protein Daily Shake vanilla (whey), optional alternative`,
] as const;

export const sourceInstructions = [
  `Add 1 cup (${WATER_ML_PER_CUP}mL) water to a large bowl. Slowly sprinkle the ${gelatinGrams}g gelatin over it and leave it to bloom while the syrup heats.`,
  `In a pot, combine ${alluloseGrams}g allulose (or 150 to 180g erythritol/Lakanto if substituting — never ${alluloseGrams}g erythritol), ${saltGrams}g salt, ${xanthanGrams}g xanthan gum, ${vanillaMillilitres}mL vanilla and the remaining 1 cup (${WATER_ML_PER_CUP}mL) water. Stir over medium heat until dissolved; small xanthan clumps are fine.`,
  'Pour the hot mixture into the gelatin bowl. Mix with a stand mixer or a hand mixer for 10 to 15 minutes, until very fluffy and tripled in volume.',
  `Optional complete-protein boost: with the mixer on low, sift in ${caseinGrams}g vanilla casein (thickens cleanly) or ${wheyGrams}g whey and mix for 30 to 60 seconds, just until combined. Adding powder earlier or over-mixing can deflate the foam.`,
  'Pour into a parchment-lined container and refrigerate for at least 8 hours, until set. Leave the lid unclipped or slightly ajar for the first 1 to 2 hours while cooling so steam escapes instead of condensing on the lid and making the top wet; clip it shut once chilled.',
  `Cut into ${servesPerBatch} pieces. Keep in an airtight container in the fridge for up to 1 week.`,
] as const;

export const sourceNotes = [
  "Based on @squenchlift's sugar-free marshmallow reel: 60g powdered gelatin, 400g allulose, 1/2 tsp salt, 2 tsp vanilla extract, 1/2 tsp xanthan gum and 2 cups water. The reel gives the whole batch as 206 kcal, 0g fat, 401g carbs and 51g protein, counting allulose as zero calories and 400g carbohydrate.",
  'Erythritol / Lakanto vs allulose warning: allulose stays amorphous and chewy at 400g, whereas erythritol (including Lakanto Monkfruit Classic) recrystallises as it cools. Using 400g of erythritol/Lakanto produces a crunchy, gritty slab with a strong cooling effect. If you cannot get allulose and use Lakanto or erythritol instead, drop the amount to 150 to 180g (the calculator uses 165g as the midpoint) and expect a firmer, less stretchy texture. Pure stevia has no bulk at all and will not whip or set the same way.',
  'Fridge lid venting: freshly whipped marshmallow goes into the fridge warm. Sealing an airtight lid straight away traps steam on the underside of the lid and drips moisture back onto the surface (and encourages sugar-alcohol crystallisation). Leave the container lid unclipped or cracked open for the first 1 to 2 hours until cool, then clip it airtight for storage.',
  'Gelatin is an incomplete protein. It is low in leucine and contains no tryptophan, so it does not drive muscle protein synthesis on its own, even though 60g of this gelatin powder supplies 52.8g of protein. The optional 40g vanilla casein boost adds 24.4g of complete protein and holds the aerated body better than whey; 30g of whey isolate adds 21.9g. Sift either in on low speed at the very end, after the foam has formed; adding powder earlier can collapse it.',
  'Allulose is about 70% as sweet as sugar, so the 400g allulose batch is less sweet than 400g sugar would be; large amounts of allulose or erythritol can also cause bloating or GI discomfort, so start with a half or quarter batch if you are new to them.',
  'Panel arithmetic differs from the reel: the Australian panel for Saweet Pure Allulose lists 200kJ (about 48 kcal) and 1.0g carbohydrate per 100g, with allulose listed separately at 99.8g per 100g. This calculator counts 400g allulose as about 191 kcal and 4.0g carbohydrate, not zero. The Nutra Naturals gelatin panel lists 1500kJ and 88g protein per 100g, so 60g is about 215 kcal and 52.8g protein. The default allulose batch is about 433 kcal and 53g protein before any whey or casein; divided into 20 pieces that is about 22 kcal and 2.7g protein each.',
  'The full batch is large: about 20 pieces and roughly 970g with allulose before evaporation. Use the batches field at 0.5 or 0.25 for a half or quarter batch; the calculator scales the ingredients, costs and piece count automatically. The 500mL water counts as zero energy and is not in the mass.',
  'The 200g allulose pack means a full allulose batch needs 2 packs. Panels and prices for the gelatin and allulose are from the Woolworths product pages indexed on 1 January 2027; Lakanto Classic 500g ($16.00) is from the QLD browse catalogue on 2 January 2027. Protein powders use the meal product list prices (24 November 2026), and vanilla and salt keep the baking recipe prices (1 July 2026). Check shelf prices.',
  'Xanthan gum: 1/2 tsp is taken as about 1.5g, using 3g per teaspoon from the existing product note. Small clumps are fine in the syrup.',
  'The reel does not state a serving size, so this page treats the full batch as 20 pieces. Store them in the fridge; marshmallows can sweat at room temperature.',
] as const;

export const ingredients: IngredientChoice[] = [
  mealIngredient({
    key: 'gelatin',
    label: 'Powdered gelatin',
    sourceAmount: `${gelatinGrams}g`,
    quantity: gelatinGrams,
    product: gelatinPowder,
  }),
  mealIngredient({
    key: 'allulose',
    label: 'Allulose sweetener',
    sourceAmount: `${alluloseGrams}g`,
    quantity: alluloseGrams,
    product: allulose,
    when: { option: 'sweetener', equals: 'allulose' },
  }),
  mealIngredient({
    key: 'erythritol',
    label: 'Lakanto Monkfruit Classic (erythritol blend)',
    sourceAmount: `${erythritolGrams}g (150–180g range)`,
    quantity: erythritolGrams,
    product: lakantoClassic,
    when: { option: 'sweetener', equals: 'erythritol' },
  }),
  mealIngredient({
    key: 'salt',
    label: 'Salt',
    sourceAmount: `1/2 tsp (about ${saltGrams}g)`,
    quantity: saltGrams,
    product: tableSalt,
  }),
  {
    key: 'vanilla',
    label: 'Vanilla extract',
    sourceAmount: `${vanillaTeaspoons} tsp (${vanillaMillilitres}mL)`,
    metricQuantity: vanillaMillilitres,
    metricUnit: 'ml',
    costQuantity: vanillaMillilitres,
    costUnit: 'ml',
    batchGrams: vanillaBatchGrams,
    products: { default: vanillaExtract },
  },
  mealIngredient({
    key: 'xanthan',
    label: 'Xanthan gum',
    sourceAmount: `1/2 tsp (about ${xanthanGrams}g)`,
    quantity: xanthanGrams,
    product: xanthanGum,
  }),
  mealIngredient({
    key: 'whey',
    label: 'Muscle Nation Protein Daily Shake, vanilla ice cream',
    sourceAmount: `${wheyGrams}g (1 scoop)`,
    quantity: wheyGrams,
    product: dailyShakeVanilla,
    when: { option: 'protein', equals: 'whey' },
  }),
  mealIngredient({
    key: 'casein',
    label: 'Muscle Nation Custard Casein (vanilla)',
    sourceAmount: `${caseinGrams}g (2 scoops)`,
    quantity: caseinGrams,
    product: custardCasein,
    when: { option: 'protein', equals: 'casein' },
  }),
];
