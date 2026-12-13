import { mealIngredient } from './mealIngredient';
import {
  beefMinceExtraLean,
  beefMinceLean,
  brownOnions,
  carrots,
  continentalShepherdsPieBase,
  freshBroccoli,
  shepherdsPiePriceDate,
  skimMilk,
  sunflowerOil,
  sweetPotato,
} from './mealProducts';
import type { IngredientChoice, RecipeOption } from './types';

const recipePageUrl = 'https://www.continental.com.au/p/shepherds-pie.html/09300667038295';

export const recipeMeta = {
  title: "Shepherd's Pie with Sweet Potato Mash and Steamed Broccoli",
  sourceName: 'Continental Recipe Base Shepherds Pie',
  sourceUrl: recipePageUrl,
  localStore: 'Selected Woolworths store',
  priceDate: shepherdsPiePriceDate,
} as const;

export const sources = [
  { name: 'Continental Recipe Base Shepherds Pie', url: recipePageUrl },
  { name: "Thomas's changes: sweet potato mash, 1 carrot, steamed broccoli" },
] as const;

export const servesPerBatch = 4;

/** The Continental method uses one carrot. */
export const carrotCount = 1;
const carrotGrams = 100;
const onionGrams = 150;
const ML_PER_TEASPOON = 5;
const oilTeaspoons = 2;
const sweetPotatoGrams = 800;
const milkMillilitres = 60;
const waterMillilitres = 250;
const broccoliGramsPerServe = 150;
const broccoliGrams = broccoliGramsPerServe * servesPerBatch;
const minceGrams = 500;

export const options: readonly RecipeOption[] = [
  {
    kind: 'choice',
    key: 'mince',
    label: 'Beef mince, 500g',
    control: 'radio',
    defaultValue: 'extra-lean',
    choices: [
      { value: 'extra-lean', label: 'Extra lean (5% fat)' },
      { value: 'lean', label: 'Lean (10% fat)' },
    ],
  },
];

export const sourceIngredients = [
  `${minceGrams}g lean beef mince, extra lean (5% fat) or lean (10% fat)`,
  '1 packet (50g) Continental Recipe Base Shepherds Pie',
  '1 onion, chopped',
  `${carrotCount} carrot, diced`,
  `${oilTeaspoons} tsp oil`,
  `${waterMillilitres}mL (1 cup) water`,
  `About ${sweetPotatoGrams}g sweet potato (about 2 medium)`,
  `${milkMillilitres}mL (¼ cup) skim milk`,
  '1 tbsp (20g) spread, optional (not counted in the totals)',
  'Grated cheddar for the top, optional (not counted in the totals)',
  `${broccoliGrams}g broccoli florets (${broccoliGramsPerServe}g per serve), steamed`,
] as const;

export const sourceInstructions = [
  'Preheat the oven to 200°C.',
  'Peel and chop the sweet potato and boil until tender, then drain. Mash it with the milk, and the spread if using.',
  'Heat the oil in a medium saucepan or frying pan and brown the mince with the onion.',
  `Add the Recipe Base, ${waterMillilitres}mL water and the carrot. Stir, cover and simmer for 10 minutes or until the carrot is tender.`,
  'Spoon the mince into an ovenproof dish and top with the mash, and the cheese if using. Bake for 20 minutes or until golden brown.',
  `Steam the broccoli until bright green and just tender. Serve ${broccoliGramsPerServe}g with each portion.`,
] as const;

export const sourceNotes = [
  "Continental's own method (https://www.continental.com.au/p/shepherds-pie.html/09300667038295) uses 500g lean mince, 4 large potatoes, 60mL milk, 1 tbsp (20g) Flora spread, 2 tsp oil, 1 onion and 1 carrot. This version swaps the potatoes for about 800g of sweet potato, an estimate for a similar volume of mash, and keeps the one carrot.",
  'The pack takes 1 cup (250mL) of water, not stock. The mince simmers for 10 minutes, then the pie bakes at 200°C for 20 minutes.',
  'The optional spread and grated cheddar are not in the calculator because their panels were not read.',
  "The Continental panel is from Open Food Facts, a volunteer-entered copy of the pack, because Woolworths' site was offline. The vegetable panels are Australian Food Composition Database values. Mince and vegetables are counted raw, sweet potato unpeeled, and the water and the cooking water count as zero.",
  `One onion is taken as ${onionGrams}g and one carrot as ${carrotGrams}g.`,
  'The Woolworths site was offline from 8 December, so the base, onion, carrot, sweet potato and broccoli prices are the last ones pantrypartner.com.au recorded (2 December 2026). The mince, oil and milk keep the prices read from Woolworths on 24 November. The Continental base is $1.80. Check the shelf price when shopping.',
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
    key: 'recipe-base',
    label: 'Continental Recipe Base Shepherds Pie',
    sourceAmount: '1 packet (50g)',
    quantity: 50,
    product: continentalShepherdsPieBase,
  }),
  mealIngredient({
    key: 'onion',
    label: 'Brown onion',
    sourceAmount: `1 onion (about ${onionGrams}g)`,
    quantity: onionGrams,
    product: brownOnions,
  }),
  mealIngredient({
    key: 'carrot',
    label: 'Carrot',
    sourceAmount: `${carrotCount} carrot (about ${carrotGrams}g)`,
    quantity: carrotCount * carrotGrams,
    product: carrots,
  }),
  mealIngredient({
    key: 'oil',
    label: 'Sunflower oil',
    sourceAmount: `${oilTeaspoons} tsp (${oilTeaspoons * ML_PER_TEASPOON}mL)`,
    quantity: oilTeaspoons * ML_PER_TEASPOON,
    product: sunflowerOil,
  }),
  mealIngredient({
    key: 'sweet-potato',
    label: 'Sweet potato',
    sourceAmount: `About ${sweetPotatoGrams}g`,
    quantity: sweetPotatoGrams,
    product: sweetPotato,
  }),
  mealIngredient({
    key: 'milk',
    label: 'Skim milk',
    sourceAmount: `${milkMillilitres}mL (¼ cup)`,
    quantity: milkMillilitres,
    product: skimMilk,
  }),
  mealIngredient({
    key: 'broccoli',
    label: 'Broccoli',
    sourceAmount: `${broccoliGrams}g (${broccoliGramsPerServe}g per serve)`,
    quantity: broccoliGrams,
    product: freshBroccoli,
  }),
];
