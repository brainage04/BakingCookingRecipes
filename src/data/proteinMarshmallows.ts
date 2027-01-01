import { mealIngredient } from './mealIngredient';
import {
  allulose,
  custardCasein,
  dailyShakeVanilla,
  gelatinPowder,
  indexedPriceDate,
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
  priceDate: indexedPriceDate,
} as const;

export const sources = [
  { name: '@squenchlift (Justin Ho), sugar-free marshmallows reel (Instagram, 10 October 2026)', url: reelUrl },
  { name: "Thomas's changes: panel-based nutrition, optional whey or casein whip-in and batch notes" },
] as const;

const gelatinGrams = 60;
const alluloseGrams = 400;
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
    key: 'protein',
    label: 'Complete-protein whip-in (optional)',
    control: 'radio',
    defaultValue: 'none',
    choices: [
      { value: 'none', label: 'None (gelatin only)' },
      { value: 'whey', label: `Whip in ${wheyGrams}g Muscle Nation Protein Daily Shake vanilla (whey)` },
      { value: 'casein', label: `Whip in ${caseinGrams}g Muscle Nation Custard Casein` },
    ],
    hint: 'Gelatin is an incomplete protein: low in leucine and no tryptophan, so it does not drive muscle protein synthesis on its own. Whey or casein adds complete protein. Whip it in at the end so the foam does not collapse.',
  },
];

export const sourceIngredients = [
  `${gelatinGrams}g powdered gelatin`,
  `${alluloseGrams}g allulose`,
  `1/2 tsp salt (about ${saltGrams}g)`,
  `${vanillaTeaspoons} tsp (${vanillaMillilitres}mL) vanilla extract`,
  `1/2 tsp (about ${xanthanGrams}g) xanthan gum`,
  `${waterCups} cups (${waterMillilitres}mL) water`,
  `${wheyGrams}g Muscle Nation Protein Daily Shake vanilla (whey), optional`,
  `${caseinGrams}g Muscle Nation Custard Casein, optional`,
] as const;

export const sourceInstructions = [
  `Add 1 cup (${WATER_ML_PER_CUP}mL) water to a large bowl. Slowly sprinkle the ${gelatinGrams}g gelatin over it and leave it to bloom while the syrup heats.`,
  `In a pot, combine the ${alluloseGrams}g allulose, ${saltGrams}g salt, ${xanthanGrams}g xanthan gum, ${vanillaMillilitres}mL vanilla and the remaining 1 cup (${WATER_ML_PER_CUP}mL) water. Stir over medium heat until dissolved; small xanthan clumps are fine.`,
  'Pour the hot mixture into the gelatin bowl. Mix with a stand mixer or a hand mixer for 10 to 15 minutes, until very fluffy and tripled in volume.',
  `Optional: with the mixer on low, sift in ${wheyGrams}g whey or ${caseinGrams}g casein and mix for 30 to 60 seconds, just until combined. Adding it earlier can deflate the foam.`,
  'Pour into a parchment-lined container and refrigerate for at least 8 hours, until set.',
  `Cut into ${servesPerBatch} pieces. Keep in an airtight container in the fridge for up to 1 week.`,
] as const;

export const sourceNotes = [
  "Based on @squenchlift's sugar-free marshmallow reel: 60g powdered gelatin, 400g allulose, 1/2 tsp salt, 2 tsp vanilla extract, 1/2 tsp xanthan gum and 2 cups water. The reel gives the whole batch as 206 kcal, 0g fat, 401g carbs and 51g protein, counting allulose as zero calories and 400g carbohydrate.",
  'Gelatin is an incomplete protein. It is low in leucine and contains no tryptophan, so it does not drive muscle protein synthesis on its own, even though 60g of this gelatin powder supplies 52.8g of protein. The optional 30g whey isolate adds 21.9g of complete protein; 40g of the casein adds 24.4g. Whip either in at the end, after the foam has formed; adding powder earlier can collapse it.',
  'Allulose provides the bulk and syrup structure that sets into a marshmallow. Pure stevia is a high-intensity sweetener with no bulk, so it will not whip or set the same way. Use allulose or another bulk sweetener. Allulose is about 70% as sweet as sugar, so this batch is less sweet than 400g sugar would be; large amounts can also cause bloating or GI discomfort, so start with a half or quarter batch if you are new to it.',
  'Panel arithmetic differs from the reel: the Australian panel for Saweet Pure Allulose lists 200kJ (about 48 kcal) and 1.0g carbohydrate per 100g, with allulose listed separately at 99.8g per 100g. This calculator counts 400g allulose as about 191 kcal and 4.0g carbohydrate, not zero. The Nutra Naturals gelatin panel lists 1500kJ and 88g protein per 100g, so 60g is about 215 kcal and 52.8g protein. The whole batch is about 433 kcal and 53g protein before any whey or casein; divided into 20 pieces that is about 22 kcal and 2.7g protein each.',
  'The full batch is large: about 20 pieces and roughly 970g before evaporation. Use the batches field at 0.5 or 0.25 for a half or quarter batch; the calculator scales the ingredients, costs and piece count automatically. The 500mL water counts as zero energy and is not in the mass.',
  'The 200g allulose pack means the full batch needs 2 packs. Panels and prices for the gelatin and allulose are from the Woolworths product pages as indexed by search on 1 January 2027, because woolworths.com.au returned HTTP 503. The protein powders use the prices already in the meal product list (read 24 November 2026), and vanilla and salt keep the prices from the cookie and brownie recipes (1 July 2026). Check shelf prices.',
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
    label: 'Muscle Nation Custard Casein',
    sourceAmount: `${caseinGrams}g (2 scoops)`,
    quantity: caseinGrams,
    product: custardCasein,
    when: { option: 'protein', equals: 'casein' },
  }),
];
