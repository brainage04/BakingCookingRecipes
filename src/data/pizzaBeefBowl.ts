import { mealIngredient } from './mealIngredient';
import {
  beefMinceExtraLean,
  beefMinceLean,
  brownOnions,
  carbBalanceWraps,
  jan2PriceDate,
  lightTastyCheese,
  pizzaSauce,
  redCapsicum,
  tomatoPaste,
  whitePotatoes,
} from './mealProducts';
import type { IngredientChoice, RecipeOption } from './types';

const reelUrl = 'https://www.instagram.com/p/DhjouLWh3qU/';

export const recipeMeta = {
  title: 'High-Protein Pizza Beef Bowl & Stuffed Capsicums',
  sourceName: '@squenchlift (Justin Ho)',
  sourceUrl: reelUrl,
  localStore: 'Selected Woolworths store',
  priceDate: jan2PriceDate,
} as const;

export const sources = [
  {
    name: '@squenchlift (Justin Ho), low-calorie pizza stuffed bell peppers reel (Instagram, 29 December 2026)',
    url: reelUrl,
  },
  {
    name: "Thomas's changes: Woolworths extra-lean mince, Leggo's pizza sauce, Light Tasty shredded cheese, and flatbread or baked potato bowl options",
  },
] as const;

const minceGrams = 1000;
const onionGrams = 150;
const tomatoPasteGrams = 30;
const pizzaSauceGrams = 250;
const cheeseGrams = 200;
const capsicumCount = 6;
const GRAMS_PER_CAPSICUM = 200;
const capsicumGrams = capsicumCount * GRAMS_PER_CAPSICUM;
const wrapCount = 4;
const GRAMS_PER_WRAP = 48;
const wrapsGrams = wrapCount * GRAMS_PER_WRAP;
const potatoGrams = 800;
const serveCount = 4;

export const servesPerBatch = serveCount;

export const options: readonly RecipeOption[] = [
  {
    kind: 'choice',
    key: 'mince',
    label: `Beef mince, ${minceGrams}g`,
    control: 'radio',
    defaultValue: 'extra-lean',
    choices: [
      { value: 'extra-lean', label: 'Extra lean (5% fat)' },
      { value: 'lean', label: 'Lean (10% fat)' },
    ],
    hint: 'Extra lean keeps the batch high in protein and lower in fat. Uses two 500g packs of Heart Smart extra-lean mince.',
  },
  {
    kind: 'choice',
    key: 'base',
    label: 'Serving base',
    control: 'radio',
    defaultValue: 'capsicums',
    choices: [
      {
        value: 'capsicums',
        label: `Stuffed red capsicums (${capsicumCount} capsicums / 12 halves, ${capsicumGrams}g)`,
      },
      {
        value: 'flatbread',
        label: `Low-cal flatbread / wraps (${wrapCount} Mission Carb Balance wraps, ${wrapsGrams}g)`,
      },
      { value: 'potatoes', label: `Baked white potato bowls (${potatoGrams}g baby potatoes)` },
      { value: 'none', label: 'Pizza beef bowl only (no base)' },
    ],
    hint: 'Capsicums give 3 stuffed halves per serve (or 6 halves for 2 large meals). Swap to Carb Balance wraps for quick pizza flatbreads, or spoon over baked/air-fried potatoes.',
  },
];

export const sourceIngredients = [
  `${minceGrams}g extra-lean beef mince (5% fat) or lean beef mince (10% fat)`,
  `1 brown onion (about ${onionGrams}g), finely diced`,
  `2 tbsp (about ${tomatoPasteGrams}g) tomato paste`,
  `1 cup (about ${pizzaSauceGrams}g) Leggo's Pizza Sauce Garlic Onion & Herbs`,
  `${cheeseGrams}g Woolworths Light Tasty shredded cheese`,
  '1 tsp garlic powder, 1 tsp smoked paprika, 1 tsp salt, 1/2 tsp black pepper (optional 1/2 tsp MSG — pantry spices not counted in totals)',
  `Base choice: ${capsicumCount} large red capsicums (12 halves, about ${capsicumGrams}g), OR ${wrapCount} Mission Carb Balance low-cal flatbread wraps (${wrapsGrams}g), OR ${potatoGrams}g baked white potatoes`,
] as const;

export const sourceInstructions = [
  'Line an air fryer basket with baking paper or foil (or use a large non-stick frying pan on high heat). Finely dice the brown onion. If stuffing capsicums, halve all 6 lengthwise and scoop out the seeds and white ribs.',
  `In a large bowl, mix ${minceGrams}g beef mince, the diced onion, ${tomatoPasteGrams}g tomato paste, garlic powder, smoked paprika, salt, black pepper and optional MSG.`,
  'Press the seasoned beef mix flat into the lined air fryer basket (work in two batches if needed) and air fry at 200°C for 8 minutes until browned — or brown in a large hot pan for 7 to 8 minutes, breaking up chunks.',
  `Transfer the browned beef to a clean bowl, break up any large clumps, and stir through ${pizzaSauceGrams}g pizza sauce and two thirds of the ${cheeseGrams}g Light Tasty cheese (saving one third for topping).`,
  'For stuffed capsicums: pack the cheesy pizza beef generously into all 12 capsicum halves, top with the remaining cheese, and air fry face-up at 200°C for 8 minutes until the cheese bubbles and pepper edges lightly char.',
  'For low-cal flatbreads or baked potato bowls: spread the beef mix onto warmed Mission Carb Balance wraps (top with reserved cheese and crisp 3 to 4 minutes at 200°C), or split air-fried/baked potatoes (200°C for 22 to 25 minutes) and load the cheesy pizza beef on top.',
  `Split into ${servesPerBatch} meal-prep containers (3 stuffed halves per serve, or combine 2 serves for 6 halves). Reheats cleanly in the microwave or for 4 minutes in an air fryer.`,
] as const;

export const sourceNotes = [
  "Based on @squenchlift's air-fryer pizza stuffed bell peppers reel (2 lb lean beef, 6 large peppers, 198g US fat-free shredded cheese, 2 tbsp tomato paste, 1 onion, 1 cup pizza sauce and spices). The reel reports 1,717 kcal and 270g protein across 12 halves (859 kcal and 135g protein per 6-half serving).",
  'Australian panel difference: Woolworths does not stock fat-free shredded cheese, so this uses 200g of Woolworths Light Tasty Shredded Cheese (25% less fat; 1,410kJ, 29.7g protein, 24.2g fat per 100g) and 1kg (two 500g packs) of extra-lean beef mince. That puts the full stuffed-capsicum batch at about 2,553 kcal and 294.7g protein across 4 serves (about 638 kcal and 73.7g protein per 3-half serve, or 1,277 kcal and 147.4g protein if split into 2 giant 6-half meals).',
  'Serving-base swaps: Mission Carb Balance wraps give a crisp high-fibre pizza flatbread option (4 wraps = 192g, about 381 kcal and 25.7g extra protein across the batch); 800g of baked white potatoes turns it into loaded pizza potato bowls; choosing no base gives a pure pizza beef bowl.',
  'Dry seasonings (garlic powder, smoked paprika, salt, pepper and optional MSG) are treated as pantry items and omitted from the calorie and cost totals.',
  "Mince and vegetables are counted raw. Beef mince and brown onion reuse the existing Woolworths product records; red capsicum ($10.90/kg), Leggo's pizza sauce twin tub ($3.50), tomato paste ($0.95), Light Tasty shredded cheese ($5.00), Mission Carb Balance wraps ($5.50) and white baby potatoes ($4.80/kg) come from the Woolworths QLD browse catalogue on 2 January 2027. Check shelf prices.",
] as const;

export const ingredients: IngredientChoice[] = [
  mealIngredient({
    key: 'mince-extra-lean',
    label: 'Extra lean beef mince (5% fat)',
    sourceAmount: `${minceGrams}g`,
    quantity: minceGrams,
    product: beefMinceExtraLean,
    when: { option: 'mince', equals: 'extra-lean' },
  }),
  mealIngredient({
    key: 'mince-lean',
    label: 'Lean beef mince (10% fat)',
    sourceAmount: `${minceGrams}g`,
    quantity: minceGrams,
    product: beefMinceLean,
    when: { option: 'mince', equals: 'lean' },
  }),
  mealIngredient({
    key: 'onion',
    label: 'Brown onion',
    sourceAmount: `1 onion (about ${onionGrams}g)`,
    quantity: onionGrams,
    product: brownOnions,
  }),
  mealIngredient({
    key: 'tomato-paste',
    label: 'Tomato paste',
    sourceAmount: `2 tbsp (about ${tomatoPasteGrams}g)`,
    quantity: tomatoPasteGrams,
    product: tomatoPaste,
  }),
  mealIngredient({
    key: 'pizza-sauce',
    label: "Leggo's Pizza Sauce",
    sourceAmount: `1 cup (about ${pizzaSauceGrams}g)`,
    quantity: pizzaSauceGrams,
    product: pizzaSauce,
  }),
  mealIngredient({
    key: 'cheese',
    label: 'Light Tasty shredded cheese',
    sourceAmount: `${cheeseGrams}g`,
    quantity: cheeseGrams,
    product: lightTastyCheese,
  }),
  mealIngredient({
    key: 'capsicums',
    label: 'Red capsicums (12 halves)',
    sourceAmount: `${capsicumCount} large (about ${capsicumGrams}g)`,
    quantity: capsicumGrams,
    product: redCapsicum,
    when: { option: 'base', equals: 'capsicums' },
  }),
  mealIngredient({
    key: 'wraps',
    label: 'Mission Carb Balance wraps (flatbread base)',
    sourceAmount: `${wrapCount} wraps (${wrapsGrams}g)`,
    quantity: wrapsGrams,
    product: carbBalanceWraps,
    when: { option: 'base', equals: 'flatbread' },
  }),
  mealIngredient({
    key: 'potatoes',
    label: 'White baby potatoes (baked bowl base)',
    sourceAmount: `${potatoGrams}g`,
    quantity: potatoGrams,
    product: whitePotatoes,
    when: { option: 'base', equals: 'potatoes' },
  }),
];
