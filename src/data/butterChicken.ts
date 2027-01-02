import { mealIngredient } from './mealIngredient';
import {
  babySpinach,
  babySpinachFolateMcg,
  babySpinachGrams,
  cauliflowerRice,
  chickenBreast,
  chickenThigh,
  indexedPriceDate,
  spiceTailorClassicButterChicken,
  spiceTailorOriginalTikkaMasala,
  spiceTailorSpicyButterChicken,
  sunflowerOil,
  whiteRice,
} from './mealProducts';
import type { IngredientChoice, RecipeOption } from './types';

export const recipeMeta = {
  title: 'Butter Chicken and Rice (The Spice Tailor)',
  sourceName: 'The Spice Tailor',
  sourceUrl: 'https://au.thespicetailor.com/products/classic-butter-chicken/',
  localStore: 'Selected Woolworths store',
  priceDate: indexedPriceDate,
} as const;

/** Batch cooked on 23 November 2026: 2 kits, 550mL of uncooked rice from a measuring cup, 1.576kg of raw chicken. */
export const exampleBatch = { kits: 2, riceMillilitres: 550, chickenGrams: 1576, oilTablespoons: 2 } as const;

/**
 * Uncooked long grain white rice at 0.78g/mL: one US cup is 185g in 237mL (USDA FoodData Central, via
 * https://cookingcalculator.app/ingredients/white-rice). A cup packed tighter reaches about 0.85g/mL, which would
 * make the rice 468g and add about 140 kcal to the batch.
 */
export const riceGramsPerMillilitre = 0.78;
export const riceGrams = Math.round(exampleBatch.riceMillilitres * riceGramsPerMillilitre);

/** One plate and 4 meal-prep containers. */
export const containersPerBatch = 5;

const ML_PER_TABLESPOON = 15;
const kitGrams = 300;
const kitsGrams = exampleBatch.kits * kitGrams;
const HALF_RICE_DIVISOR = 2;
const halfRiceMillilitres = exampleBatch.riceMillilitres / HALF_RICE_DIVISOR;
const halfRiceGrams = Math.round(riceGrams / HALF_RICE_DIVISOR);
const cauliflowerRiceGrams = 500;
const minChickenGrams = 0;
const maxChickenGrams = 2500;
const highProteinChickenGrams = 2000;

export const options: readonly RecipeOption[] = [
  {
    kind: 'choice',
    key: 'kit',
    label: 'Kit',
    control: 'radio',
    defaultValue: 'classic',
    choices: [
      { value: 'classic', label: 'Classic Butter Chicken (mild)' },
      { value: 'spicy', label: 'Spicy Butter Chicken' },
      { value: 'tikka', label: 'Original Tikka Masala' },
    ],
  },
  {
    kind: 'choice',
    key: 'chicken',
    label: 'Chicken',
    control: 'radio',
    defaultValue: 'breast',
    choices: [
      { value: 'breast', label: 'Chicken breast' },
      { value: 'thigh', label: 'Chicken thigh' },
    ],
  },
  {
    kind: 'choice',
    key: 'rice',
    label: 'Rice',
    control: 'radio',
    defaultValue: 'standard',
    choices: [
      {
        value: 'standard',
        label: `Standard: ${exampleBatch.riceMillilitres}mL uncooked white rice (about ${riceGrams}g)`,
      },
      {
        value: 'half',
        label: `Half rice: ${halfRiceMillilitres}mL uncooked white rice (about ${halfRiceGrams}g)`,
      },
      {
        value: 'cauliflower',
        label: `Cauliflower rice: ${cauliflowerRiceGrams}g frozen cauliflower rice, no white rice`,
      },
      { value: 'none', label: 'No rice' },
    ],
    hint: `Halving the white rice cuts about 153 kcal per container. Swapping it for cauliflower rice cuts about 273 kcal per container, and the pack is about $5.80.`,
  },
  {
    kind: 'amount',
    key: 'chickenGrams',
    label: 'Raw chicken',
    unit: 'g',
    defaultValue: exampleBatch.chickenGrams,
    min: minChickenGrams,
    max: maxChickenGrams,
    hint: `${exampleBatch.chickenGrams}g is the 23 November batch. Raising it to ${highProteinChickenGrams}g with cauliflower rice gives about 596 kcal and 96g protein per container.`,
  },
  {
    kind: 'toggle',
    key: 'oil',
    label: "Cook with the kit's oil step (1 tbsp sunflower oil per kit)",
    defaultValue: false,
  },
  {
    kind: 'toggle',
    key: 'spinach',
    label: `Wilt in ${babySpinachGrams}g baby spinach at the end`,
    defaultValue: false,
    hint: `Palak-style. About ${babySpinachFolateMcg}mcg folate per batch, or about ${Math.round(babySpinachFolateMcg / containersPerBatch)}mcg per container. It wilts in about 1 minute.`,
  },
];

export const sourceIngredients = [
  `${exampleBatch.kits} The Spice Tailor kits (${kitsGrams}g): Classic Butter Chicken, Spicy Butter Chicken or Original Tikka Masala`,
  `${exampleBatch.chickenGrams}g raw chicken breast or chicken thigh by default (adjustable)`,
  `${exampleBatch.riceMillilitres}mL uncooked white rice, measured in a cup (about ${riceGrams}g), or ${halfRiceMillilitres}mL for half rice, or ${cauliflowerRiceGrams}g cauliflower rice`,
  `${exampleBatch.oilTablespoons} tbsp sunflower oil, optional (1 tbsp per kit)`,
  `${babySpinachGrams}g baby spinach, optional, wilted in at the end`,
] as const;

export const sourceInstructions = [
  'Cut the chicken into generous pieces.',
  "Heat 1 tbsp of oil in a pan per kit, add the kit's spices and cook for 20 seconds.",
  'Add the chicken and brown lightly. Add the base sauce and simmer for 1 to 2 minutes.',
  'Stir in the main sauce and simmer for 3 to 5 minutes, or until the chicken is cooked through.',
  `Optional: stir in ${babySpinachGrams}g of baby spinach after the main sauce and wilt it for about 1 minute.`,
  'Cook the rice, or steam the cauliflower rice in its place. Split the chicken, sauce and rice or cauliflower into 5 equal portions: one plate and 4 meal-prep containers.',
] as const;

export const sourceNotes = [
  'The weights are the batch cooked on 23 November 2026: 2 kits, 550mL of uncooked rice and 1.576kg of raw chicken breast, split into 5 equal containers. The rice and chicken amounts are adjustable: halve the rice, swap it for cauliflower rice, or leave it out, and raise the chicken to 2kg for a higher chicken-to-sauce ratio.',
  'A 500g pack of Birds Eye Frozen Veggie Rice Cauliflower has 135kJ, 2.4g protein, 3.5g carbohydrate and 0.4g fat per 100g (Woolworths panel read 1 January 2027, $5.80 a pack). Swapping the 429g white rice for it cuts each container by about 273 kcal; halving the white rice cuts about 153 kcal per container. With cauliflower rice and 2kg of chicken the batch is about 596 kcal and 96g protein per container, versus about 781 kcal and 81g with the defaults.',
  'The cauliflower rice price is from 1 January 2027. The kits, chicken, white rice and oil keep the prices read from Woolworths on 24 November 2026.',
  "The kit's own instructions (https://au.thespicetailor.com/products/classic-butter-chicken/) do not fix an amount of chicken. The maker's recipe card uses 250g of chicken thigh per kit (https://au.thespicetailor.com/recipes/classic-butter-chicken-with-rice/).",
  'Buy the kits at 40 to 50 percent off and keep 4 to 6 in the cupboard.',
  "The Spice Tailor's Australian range has no Spicy Tikka Masala (https://au.thespicetailor.com/products/). It sells Classic Butter Chicken, Spicy Butter Chicken and Original Tikka Masala.",
  'Woolworths calls the mild kit Classic Butter Chicken. The Original Butter Chicken made on 23 November is taken as that kit.',
  'Rice is taken as 0.78g per mL when uncooked (USDA FoodData Central, via https://cookingcalculator.app/ingredients/white-rice). A cup packed tighter, at 0.85g per mL, would add about 27 kcal to each container.',
  'Chicken is counted raw and rice uncooked, as the panels list them. Cooking changes only the water, so the totals stay the same.',
  `Baby spinach has 158mcg of folate per 100g raw (Australian Food Composition Database, via https://totality360.com.au/foods/spinach-baby-fresh.html), so ${babySpinachGrams}g is about ${babySpinachFolateMcg}mcg a batch. Mature raw spinach has more (194mcg per 100g, USDA FoodData Central 168462). Its price is the last one pantrypartner.com.au recorded for Woolworths (2 December 2026), because the Woolworths site was offline.`,
] as const;

const kitIngredients = [
  {
    key: 'kit-classic',
    value: 'classic',
    label: 'The Spice Tailor Classic Butter Chicken',
    product: spiceTailorClassicButterChicken,
  },
  {
    key: 'kit-spicy',
    value: 'spicy',
    label: 'The Spice Tailor Spicy Butter Chicken',
    product: spiceTailorSpicyButterChicken,
  },
  {
    key: 'kit-tikka',
    value: 'tikka',
    label: 'The Spice Tailor Original Tikka Masala',
    product: spiceTailorOriginalTikkaMasala,
  },
].map(({ key, value, label, product }) =>
  mealIngredient({
    key,
    label,
    sourceAmount: `${exampleBatch.kits} kits (${kitsGrams}g)`,
    quantity: kitsGrams,
    product,
    when: { option: 'kit', equals: value },
  }),
);

export const ingredients: IngredientChoice[] = [
  ...kitIngredients,
  mealIngredient({
    key: 'chicken-breast',
    label: 'Raw chicken breast',
    sourceAmount: `${exampleBatch.chickenGrams}g by default`,
    quantity: 1,
    product: chickenBreast,
    when: { option: 'chicken', equals: 'breast' },
    perUnitOf: 'chickenGrams',
  }),
  mealIngredient({
    key: 'chicken-thigh',
    label: 'Raw chicken thigh',
    sourceAmount: `${exampleBatch.chickenGrams}g by default`,
    quantity: 1,
    product: chickenThigh,
    when: { option: 'chicken', equals: 'thigh' },
    perUnitOf: 'chickenGrams',
  }),
  mealIngredient({
    key: 'rice',
    label: 'White rice, uncooked',
    sourceAmount: `${exampleBatch.riceMillilitres}mL (about ${riceGrams}g)`,
    quantity: exampleBatch.riceMillilitres * riceGramsPerMillilitre,
    product: whiteRice,
    when: { option: 'rice', equals: 'standard' },
  }),
  mealIngredient({
    key: 'rice-half',
    label: 'White rice, uncooked (half)',
    sourceAmount: `${halfRiceMillilitres}mL (about ${halfRiceGrams}g)`,
    quantity: halfRiceMillilitres * riceGramsPerMillilitre,
    product: whiteRice,
    when: { option: 'rice', equals: 'half' },
  }),
  mealIngredient({
    key: 'cauliflower-rice',
    label: 'Cauliflower rice',
    sourceAmount: `${cauliflowerRiceGrams}g`,
    quantity: cauliflowerRiceGrams,
    product: cauliflowerRice,
    when: { option: 'rice', equals: 'cauliflower' },
  }),
  mealIngredient({
    key: 'oil',
    label: 'Sunflower oil',
    sourceAmount: `${exampleBatch.oilTablespoons} tbsp (${exampleBatch.oilTablespoons * ML_PER_TABLESPOON}mL)`,
    quantity: exampleBatch.oilTablespoons * ML_PER_TABLESPOON,
    product: sunflowerOil,
    when: { option: 'oil', equals: true },
  }),
  mealIngredient({
    key: 'spinach',
    label: 'Baby spinach',
    sourceAmount: `${babySpinachGrams}g`,
    quantity: babySpinachGrams,
    product: babySpinach,
    when: { option: 'spinach', equals: true },
  }),
];
