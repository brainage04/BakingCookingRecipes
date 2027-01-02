import {
  BUTTER_KJ_PER_100G,
  DARK_CHOCOLATE_CHIPS_KJ_PER_100G,
  EGGS_KJ_PER_100G,
  kcalFromKj,
  PLAIN_FLOUR_KJ_PER_100G,
  PROTEIN_FLOUR_KJ_PER_100G,
} from './energy';
import { mealIngredient } from './mealIngredient';
import {
  bakingPowder,
  banana,
  custardCasein,
  dailyShakeVanilla,
  groundCinnamon,
  highProteinGreekYoghurt,
  jan2PriceDate,
  sugarFreeMapleSyrup,
  tableSalt,
  vanillaExtract,
} from './mealProducts';
import type { IngredientChoice, ProductChoice, RecipeOption } from './types';

const reelUrl = 'https://www.instagram.com/p/DePV9rnxVpI/';

export const recipeMeta = {
  title: 'High-Protein Brown Butter Banana Bread',
  sourceName: '@lukezfit',
  sourceUrl: reelUrl,
  localStore: 'Selected Woolworths store',
  priceDate: jan2PriceDate,
} as const;

export const sources = [
  { name: '@lukezfit, Cut the Junk Ep. 5: Brown butter banana bread (Instagram, 8 October 2026)', url: reelUrl },
  {
    name: "Thomas's changes: brown-butter-first order, Vetta protein flour, vanilla protein powder, Greek yoghurt and zero-sugar maple syrup",
  },
] as const;

const butterGrams = 60;
const bananaCount = 3;
const GRAMS_PER_BANANA = 150;
const bananaGrams = bananaCount * GRAMS_PER_BANANA;
const yoghurtGrams = 150;
const mapleMillilitres = 80;
const eggCount = 2;
const GRAMS_PER_EGG = 50;
const eggGrams = eggCount * GRAMS_PER_EGG;
const vanillaMillilitres = 5;
const vanillaBatchGrams = 4.2;
const flourGrams = 160;
const proteinPowderGrams = 60;
const bakingSodaGrams = 4.6;
const bakingPowderGrams = 2;
const cinnamonGrams = 2.6;
const saltGrams = 1.5;
const chocChipsGrams = 50;
const sliceCount = 10;

export const slicesPerBatch = sliceCount;

const woolworthsSearchSource =
  'Woolworths online search result observed for the selected shopping target. Final in-store pricing can differ until the store is selected in Woolworths.';
const woolworthsProductSource =
  'Woolworths product page for identity/nutrition plus Woolworths search result for current price.';

const flourProducts: IngredientChoice['products'] = {
  default: {
    id: '33282',
    name: 'Essentials Plain Flour 1kg',
    packageQuantity: 1000,
    packageUnit: 'g',
    priceAud: 1.3,
    unitPriceLabel: '$1.30 / 1kg',
    url: 'https://www.woolworths.com.au/shop/productdetails/33282/essentials-plain-flour',
    source: woolworthsProductSource,
    kcalPer100g: kcalFromKj(PLAIN_FLOUR_KJ_PER_100G),
    macrosPer100g: { protein: 10.9, carbohydrates: 73.6, fat: 1.4 },
  },
  proteinFlour: {
    id: '142314',
    name: 'Vetta Smart Protein Plain Flour 1kg',
    packageQuantity: 1000,
    packageUnit: 'g',
    priceAud: 4.5,
    unitPriceLabel: '$4.50 / 1kg',
    url: 'https://www.woolworths.com.au/shop/productdetails/142314/vetta-smart-protein-plain-flour',
    source: woolworthsProductSource,
    kcalPer100g: kcalFromKj(PROTEIN_FLOUR_KJ_PER_100G),
    macrosPer100g: { protein: 22.4, carbohydrates: 55.8, fat: 1.8 },
  },
};

const butterProduct: ProductChoice = {
  id: '450346',
  name: 'Essentials Unsalted Butter 500g',
  packageQuantity: 500,
  packageUnit: 'g',
  priceAud: 7,
  unitPriceLabel: '$1.40 / 100g',
  url: 'https://www.woolworths.com.au/shop/search/products?searchTerm=unsalted%20butter',
  source: woolworthsSearchSource,
  kcalPer100g: kcalFromKj(BUTTER_KJ_PER_100G),
  macrosPer100g: { protein: 0.6, carbohydrates: 0.6, fat: 82.9 },
  nutritionNote:
    'Nutrition uses Essentials Unsalted Butter 250g label because the 500g search result page did not expose nutrition.',
};

const eggProduct: ProductChoice = {
  id: '165367',
  name: 'Woolworths 12 Extra Large Barn Laid Cage Free Eggs 700g',
  packageQuantity: 12,
  packageUnit: 'egg',
  priceAud: 5,
  unitPriceLabel: '$0.71 / 100g',
  url: 'https://www.woolworths.com.au/shop/productdetails/165367/woolworths-12-extra-large-cage-free-eggs',
  source: woolworthsProductSource,
  kcalPer100g: kcalFromKj(EGGS_KJ_PER_100G),
  macrosPer100g: { protein: 12.7, carbohydrates: 0.7, fat: 9.9 },
  nutritionNote: 'Nutrition uses about 50g edible egg per large egg.',
};

const bakingSodaProduct: ProductChoice = {
  id: '251189',
  name: 'Essentials Bicarbonate Soda 500g',
  packageQuantity: 500,
  packageUnit: 'g',
  priceAud: 2.45,
  unitPriceLabel: '$0.49 / 100g',
  url: 'https://www.woolworths.com.au/shop/productdetails/251189/essentials-bicarbonate-soda',
  source: woolworthsProductSource,
  kcalPer100g: 0,
  macrosPer100g: { protein: 0, carbohydrates: 0, fat: 0 },
  nutritionNote: 'Leavening agent, calories treated as zero.',
};

const darkChocChipsProduct: ProductChoice = {
  id: '6036943',
  name: 'Woolworths Dark Chocolate Chips 200g',
  packageQuantity: 200,
  packageUnit: 'g',
  priceAud: 4.5,
  unitPriceLabel: '$2.25 / 100g',
  url: 'https://www.woolworths.com.au/shop/productdetails/6036943/woolworths-dark-chocolate-chips',
  source: woolworthsProductSource,
  kcalPer100g: kcalFromKj(DARK_CHOCOLATE_CHIPS_KJ_PER_100G),
  macrosPer100g: { protein: 5.3, carbohydrates: 56.4, fat: 28.4 },
};

export const options: readonly RecipeOption[] = [
  {
    kind: 'choice',
    key: 'protein',
    label: `Vanilla protein powder (${proteinPowderGrams}g)`,
    control: 'radio',
    defaultValue: 'whey',
    choices: [
      { value: 'whey', label: `${proteinPowderGrams}g Muscle Nation Protein Daily Shake vanilla (whey)` },
      { value: 'casein', label: `${proteinPowderGrams}g Muscle Nation Custard Casein (vanilla)` },
    ],
    hint: 'Whey adds 43.8g complete protein across the loaf; casein adds 36.7g and produces a denser, slightly more tender crumb. Do not over-bake or protein loaves dry out.',
  },
  {
    kind: 'toggle',
    key: 'chocChips',
    label: `Fold in ${chocChipsGrams}g dark chocolate chips`,
    defaultValue: true,
    hint: 'Adds about 25 kcal per slice. Keep a quarter of the chips to scatter on top before baking.',
  },
];

export const sourceIngredients = [
  `${butterGrams}g real unsalted butter (not light spread, which burns instead of browning)`,
  `${bananaCount} very ripe bananas (about ${bananaGrams}g peeled)`,
  `${yoghurtGrams}g plain high-protein Greek yoghurt`,
  `${mapleMillilitres}mL zero-sugar maple syrup`,
  `${eggCount} large eggs`,
  `1 tsp (${vanillaMillilitres}mL) vanilla extract`,
  `${flourGrams}g Vetta Smart Protein Plain Flour (or plain flour)`,
  `${proteinPowderGrams}g (2 scoops) vanilla protein powder`,
  `1 tsp (about ${bakingSodaGrams}g) baking soda`,
  `1/2 tsp (about ${bakingPowderGrams}g) baking powder`,
  `1 tsp (about ${cinnamonGrams}g) ground cinnamon`,
  `1/4 tsp (about ${saltGrams}g) salt`,
  `${chocChipsGrams}g dark chocolate chips, optional`,
] as const;

export const sourceInstructions = [
  'Preheat the oven to 175°C (160°C fan-forced). Line a standard loaf tin with baking paper, leaving overhang on the sides to lift the loaf out.',
  `Brown the butter first: melt ${butterGrams}g real unsalted butter in a light-coloured saucepan over medium heat, swirling continuously for 3 to 4 minutes until it foams, crackles, smells nutty and develops toasted brown specks. Immediately pour into a heatproof bowl (scraping in every browned bit) and leave to cool for 5 minutes while you mash the bananas so scorching-hot butter does not scramble the eggs.`,
  `In a large bowl, mash the ${bananaCount} ripe bananas thoroughly with a fork until mostly smooth.`,
  `Whisk ${yoghurtGrams}g Greek yoghurt, ${mapleMillilitres}mL zero-sugar maple syrup, ${eggCount} eggs and ${vanillaMillilitres}mL vanilla extract into the bananas. Stream in the slightly cooled brown butter (with all the browned milk solids) while whisking.`,
  `In a second bowl, whisk together ${flourGrams}g Vetta protein flour (or plain flour), ${proteinPowderGrams}g vanilla protein powder, 1 tsp baking soda, 1/2 tsp baking powder, 1 tsp ground cinnamon and 1/4 tsp salt.`,
  'Fold the dry mix gently into the wet bowl until just combined; do not over-mix or the crumb turns rubbery. If using dark chocolate chips, fold in three quarters now.',
  'Pour into the lined loaf tin, scatter the remaining chocolate chips on top, and bake at 175°C (160°C fan-forced) for 42 to 48 minutes. Cover loosely with foil at 30 minutes if the top darkens quickly; pull it when a skewer comes out with a few moist crumbs.',
  `Cool in the tin for 15 minutes before lifting out and slicing into ${slicesPerBatch} slices. Keeps 5 days in the fridge or freezes sliced.`,
] as const;

export const sourceNotes = [
  'Sequential brown-butter-first order matters: browning the 60g of butter before mashing the bananas gives it 5 minutes to drop below egg-scrambling temperature without adding idle wait time.',
  'Use real unsalted butter for browning. Light margarines and spreads have high water and vegetable-oil content and burn or separate instead of forming nutty browned milk solids.',
  'With the default Vetta Smart Protein Plain Flour swap, 60g vanilla whey and 50g dark chocolate chips, one loaf (10 thick slices) comes to about 2,196 kcal and 114.3g protein (about 220 kcal and 11.4g protein per slice). Unticking the chocolate chips drops it to about 194 kcal per slice.',
  'Zero-sugar maple syrup (Queen Sugar Free Maple Flavoured Syrup) is sweetened with sorbitol and sucralose: its panel lists 245kJ and <1g available carbohydrate per 100mL (16.2g sorbitol per 100mL). Large amounts of sorbitol can cause GI discomfort.',
  'Vetta protein flour, plain flour, butter, eggs, baking soda, salt, vanilla and dark chocolate chips reuse the Woolworths product records from the cookie and brownie recipes (1 July 2026); Greek yoghurt and bananas reuse the meal product list; baking powder ($2.85) and ground cinnamon ($2.00) come from the Woolworths QLD browse catalogue on 2 January 2027. Check shelf prices.',
] as const;

export const ingredients: IngredientChoice[] = [
  {
    key: 'butter',
    label: 'Unsalted butter (for browning)',
    sourceAmount: `${butterGrams}g`,
    metricQuantity: butterGrams,
    metricUnit: 'g',
    costQuantity: butterGrams,
    costUnit: 'g',
    batchGrams: butterGrams,
    products: { default: butterProduct },
  },
  mealIngredient({
    key: 'bananas',
    label: 'Ripe bananas',
    sourceAmount: `${bananaCount} bananas (about ${bananaGrams}g)`,
    quantity: bananaGrams,
    product: banana,
  }),
  mealIngredient({
    key: 'greek-yoghurt',
    label: 'High-protein Greek yoghurt',
    sourceAmount: `${yoghurtGrams}g`,
    quantity: yoghurtGrams,
    product: highProteinGreekYoghurt,
  }),
  mealIngredient({
    key: 'maple-syrup',
    label: 'Zero-sugar maple syrup',
    sourceAmount: `${mapleMillilitres}mL (about 1/3 cup)`,
    quantity: mapleMillilitres,
    product: sugarFreeMapleSyrup,
  }),
  {
    key: 'eggs',
    label: 'Large eggs',
    sourceAmount: `${eggCount} large eggs`,
    metricQuantity: eggCount,
    metricUnit: 'egg',
    costQuantity: eggCount,
    costUnit: 'egg',
    batchGrams: eggGrams,
    products: { default: eggProduct },
  },
  {
    key: 'vanilla',
    label: 'Vanilla extract',
    sourceAmount: `1 tsp (${vanillaMillilitres}mL)`,
    metricQuantity: vanillaMillilitres,
    metricUnit: 'ml',
    costQuantity: vanillaMillilitres,
    costUnit: 'ml',
    batchGrams: vanillaBatchGrams,
    products: { default: vanillaExtract },
  },
  {
    key: 'flour',
    label: 'Plain / protein flour',
    sourceAmount: `${flourGrams}g`,
    metricQuantity: flourGrams,
    metricUnit: 'g',
    costQuantity: flourGrams,
    costUnit: 'g',
    batchGrams: flourGrams,
    products: flourProducts,
  },
  mealIngredient({
    key: 'whey',
    label: 'Muscle Nation Protein Daily Shake, vanilla ice cream',
    sourceAmount: `${proteinPowderGrams}g (2 scoops)`,
    quantity: proteinPowderGrams,
    product: dailyShakeVanilla,
    when: { option: 'protein', equals: 'whey' },
  }),
  mealIngredient({
    key: 'casein',
    label: 'Muscle Nation Custard Casein (vanilla)',
    sourceAmount: `${proteinPowderGrams}g (3 scoops)`,
    quantity: proteinPowderGrams,
    product: custardCasein,
    when: { option: 'protein', equals: 'casein' },
  }),
  {
    key: 'baking-soda',
    label: 'Baking soda / bicarbonate soda',
    sourceAmount: `1 tsp (about ${bakingSodaGrams}g)`,
    metricQuantity: bakingSodaGrams,
    metricUnit: 'g',
    costQuantity: bakingSodaGrams,
    costUnit: 'g',
    batchGrams: bakingSodaGrams,
    products: { default: bakingSodaProduct },
  },
  mealIngredient({
    key: 'baking-powder',
    label: 'Baking powder',
    sourceAmount: `1/2 tsp (about ${bakingPowderGrams}g)`,
    quantity: bakingPowderGrams,
    product: bakingPowder,
  }),
  mealIngredient({
    key: 'cinnamon',
    label: 'Ground cinnamon',
    sourceAmount: `1 tsp (about ${cinnamonGrams}g)`,
    quantity: cinnamonGrams,
    product: groundCinnamon,
  }),
  mealIngredient({
    key: 'salt',
    label: 'Salt',
    sourceAmount: `1/4 tsp (about ${saltGrams}g)`,
    quantity: saltGrams,
    product: tableSalt,
  }),
  {
    key: 'choc-chips',
    label: 'Dark chocolate chips',
    sourceAmount: `${chocChipsGrams}g`,
    metricQuantity: chocChipsGrams,
    metricUnit: 'g',
    costQuantity: chocChipsGrams,
    costUnit: 'g',
    batchGrams: chocChipsGrams,
    products: { default: darkChocChipsProduct },
    when: { option: 'chocChips', equals: true },
  },
];
