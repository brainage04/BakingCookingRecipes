import type { AlternativeControl } from '../data/recipes';
import type {
  IngredientChoice,
  MacroBreakdown,
  MetricUnit,
  OptionState,
  ProductChoice,
  RecipeOption,
  Unit,
} from '../data/types';
import { NO_AMOUNT, NUTRITION_BASIS_GRAMS, PACK_RATIO_PRECISION, SINGULAR_COUNT, WHOLE_BATCH } from './constants';

export type AlternativeState = Readonly<Record<string, boolean>>;

export interface IngredientCalculation {
  ingredient: IngredientChoice;
  product: ProductChoice;
  scaledMetric: number;
  scaledCost: number;
  /**
   * Whole packs for this row's product. Ingredients sharing a product (egg and egg yolk) are bought together: the
   * first row carries the combined basket and later rows point at it.
   */
  basket: BasketCalculation | SharedBasket;
}

export interface BasketCalculation {
  packageCount: number;
  cost: number;
}

export interface SharedBasket {
  /** Label of the ingredient row whose basket includes this row. */
  sharedWith: string;
}

export interface RecipeCalculation {
  rows: IngredientCalculation[];
  servings: number;
  massGrams: number;
  caloriesPerBatch: number;
  caloriesPerServing: number;
  macrosPerBatch: MacroBreakdown;
  macrosPerServing: MacroBreakdown;
  usedTotal: number;
  basketTotal: number;
}

export interface ShoppingRecipe {
  slug: string;
  title: string;
  ingredients: readonly IngredientChoice[];
  alternativeControls: readonly AlternativeControl[];
  options?: readonly RecipeOption[];
}

export interface ShoppingBreakdown {
  recipeTitle: string;
  ingredientLabel: string;
  quantity: number;
  unit: Unit;
}

export interface ShoppingRow {
  product: ProductChoice;
  quantity: number;
  unit: Unit;
  breakdown: ShoppingBreakdown[];
  packageCount: number;
  basketCost: number;
}

export interface ShoppingCalculation {
  rows: ShoppingRow[];
  usedTotal: number;
  basketTotal: number;
}

const quantityNumber = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 1 });

export function normalizeBatchInput(value: string): number {
  if (!/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim())) return NO_AMOUNT;
  const batches = Number(value);
  return batches <= Number.MAX_SAFE_INTEGER ? batches : NO_AMOUNT;
}

export function formatQuantity(value: number, unit: MetricUnit): string {
  const rounded = Number.isInteger(value) ? String(value) : quantityNumber.format(value);
  const formatted = value > NO_AMOUNT && rounded === '0' ? '<0.1' : rounded;
  if (unit === 'g' || unit === 'ml') return `${formatted}${unit}`;
  return `${formatted} ${formatted === String(SINGULAR_COUNT) ? unit : `${unit}s`}`;
}

export function optionDefaults(options: readonly RecipeOption[] = []): OptionState {
  return Object.fromEntries(options.map((option) => [option.key, option.defaultValue]));
}

/**
 * Keeps the ingredients the selected options call for and scales amount-driven rows by their option's value.
 * A row scaled to nothing drops out, so a 0 tbsp PB2 amount leaves PB2 off the table and the shopping list.
 */
export function resolveIngredients(
  ingredients: readonly IngredientChoice[],
  options: readonly RecipeOption[] | undefined,
  state: OptionState = optionDefaults(options),
): IngredientChoice[] {
  const resolved: IngredientChoice[] = [];
  for (const ingredient of ingredients) {
    if (ingredient.when) {
      const { option, equals } = ingredient.when;
      const selected = state[option] ?? options?.find((item) => item.key === option)?.defaultValue;
      if (selected !== equals) continue;
    }
    if (!ingredient.perUnitOf) {
      resolved.push(ingredient);
      continue;
    }
    const option = options?.find((item) => item.key === ingredient.perUnitOf);
    const amount = Number(state[ingredient.perUnitOf] ?? option?.defaultValue);
    const min = option?.kind === 'amount' ? option.min : NO_AMOUNT;
    const max = option?.kind === 'amount' ? option.max : undefined;
    const factor = Number.isFinite(amount) ? Math.min(max ?? Number.MAX_SAFE_INTEGER, Math.max(min, amount)) : min;
    if (factor === NO_AMOUNT) continue;
    resolved.push({
      ...ingredient,
      metricQuantity: ingredient.metricQuantity * factor,
      costQuantity: ingredient.costQuantity * factor,
      batchGrams: ingredient.batchGrams * factor,
    });
  }
  return resolved;
}

/** Products are the same purchase when these match, so their quantities share whole packs. */
function productKey(product: ProductChoice): string {
  return `${product.id}:${product.name}:${product.packageUnit}`;
}

export function productFor(
  ingredient: IngredientChoice,
  controls: readonly AlternativeControl[],
  alternatives: AlternativeState,
): ProductChoice {
  for (const control of controls) {
    const product = ingredient.products[control.productKey];
    if (product && alternatives[control.key]) return product;
  }
  return ingredient.products.default;
}

/** `quantity` is in the product's package unit. */
export function usedCost(product: ProductChoice, quantity: number): number {
  return (quantity * product.priceAud) / product.packageQuantity;
}

/**
 * `quantity` is in the product's package unit. The pack ratio is rounded before `Math.ceil` so floating-point noise
 * from summing fractional batches (1000.0000000000001g of a 1kg bag) does not buy an extra pack.
 */
export function basketFor(product: ProductChoice, quantity: number): BasketCalculation {
  const packs = Math.round((quantity / product.packageQuantity) * PACK_RATIO_PRECISION) / PACK_RATIO_PRECISION;
  // Rounding should smooth the edge of a whole pack, never erase a positive purchase.
  const packageCount = quantity > NO_AMOUNT ? Math.max(WHOLE_BATCH, Math.ceil(packs)) : NO_AMOUNT;
  return { packageCount, cost: packageCount * product.priceAud };
}

export function caloriesForBatch(ingredient: IngredientChoice, product: ProductChoice): number {
  if (product.kcalPer100g === null) return NO_AMOUNT;
  return (ingredient.batchGrams * product.kcalPer100g) / NUTRITION_BASIS_GRAMS;
}

export function macrosForBatch(ingredient: IngredientChoice, product: ProductChoice): MacroBreakdown {
  if (product.macrosPer100g === null) return { protein: 0, carbohydrates: 0, fat: 0 };
  return scaleMacros(product.macrosPer100g, ingredient.batchGrams / NUTRITION_BASIS_GRAMS);
}

export function batchMassGrams(ingredients: readonly IngredientChoice[]): number {
  return ingredients.reduce((total, ingredient) => total + ingredient.batchGrams, NO_AMOUNT);
}

export function addMacros(left: MacroBreakdown, right: MacroBreakdown): MacroBreakdown {
  return {
    protein: left.protein + right.protein,
    carbohydrates: left.carbohydrates + right.carbohydrates,
    fat: left.fat + right.fat,
  };
}

export function scaleMacros(macros: MacroBreakdown, multiplier: number): MacroBreakdown {
  return {
    protein: macros.protein * multiplier,
    carbohydrates: macros.carbohydrates * multiplier,
    fat: macros.fat * multiplier,
  };
}

export function calculateRecipe(
  ingredients: readonly IngredientChoice[],
  controls: readonly AlternativeControl[],
  alternatives: AlternativeState,
  batches: number,
  servingsPerBatch: number,
): RecipeCalculation {
  let caloriesPerBatch = 0;
  let macrosPerBatch: MacroBreakdown = { protein: 0, carbohydrates: 0, fat: 0 };
  let usedTotal = 0;
  let basketTotal = 0;

  const selections = ingredients.map((ingredient) => ({
    ingredient,
    product: productFor(ingredient, controls, alternatives),
    quantity: ingredient.costQuantity * batches,
  }));
  const productTotals = new Map<string, { owner: number; label: string; quantity: number }>();
  selections.forEach(({ ingredient, product, quantity }, index) => {
    const total = productTotals.get(productKey(product));
    if (total) total.quantity += quantity;
    else productTotals.set(productKey(product), { owner: index, label: ingredient.label, quantity });
  });

  const rows = selections.map(({ ingredient, product, quantity }, index): IngredientCalculation => {
    const scaledCost = usedCost(product, quantity);
    const total = productTotals.get(productKey(product));
    let basket: BasketCalculation | SharedBasket;
    if (total && total.owner !== index) basket = { sharedWith: total.label };
    else {
      basket = basketFor(product, total?.quantity ?? quantity);
      basketTotal += basket.cost;
    }

    caloriesPerBatch += caloriesForBatch(ingredient, product);
    macrosPerBatch = addMacros(macrosPerBatch, macrosForBatch(ingredient, product));
    usedTotal += scaledCost;

    return {
      ingredient,
      product,
      scaledMetric: ingredient.metricQuantity * batches,
      scaledCost,
      basket,
    };
  });

  return {
    rows,
    servings: servingsPerBatch * batches,
    massGrams: batchMassGrams(ingredients) * batches,
    caloriesPerBatch,
    caloriesPerServing: caloriesPerBatch / servingsPerBatch,
    macrosPerBatch,
    macrosPerServing: scaleMacros(macrosPerBatch, WHOLE_BATCH / servingsPerBatch),
    usedTotal,
    basketTotal,
  };
}

export function calculateShoppingList(
  recipes: readonly ShoppingRecipe[],
  batchesBySlug: Readonly<Record<string, number>>,
  alternatives: AlternativeState,
  optionStatesBySlug: Readonly<Record<string, OptionState>> = {},
): ShoppingCalculation {
  const combined = new Map<string, Omit<ShoppingRow, 'packageCount' | 'basketCost'>>();
  let usedTotal = 0;

  for (const recipe of recipes) {
    const batches = batchesBySlug[recipe.slug] ?? NO_AMOUNT;
    if (batches <= NO_AMOUNT) continue;

    const ingredients = resolveIngredients(recipe.ingredients, recipe.options, optionStatesBySlug[recipe.slug]);
    for (const ingredient of ingredients) {
      const product = productFor(ingredient, recipe.alternativeControls, alternatives);
      const quantity = ingredient.costQuantity * batches;
      const key = productKey(product);
      usedTotal += usedCost(product, quantity);

      const entry = combined.get(key) ?? {
        product,
        quantity: 0,
        unit: ingredient.costUnit,
        breakdown: [],
      };
      entry.quantity += quantity;
      entry.breakdown.push({
        recipeTitle: recipe.title,
        ingredientLabel: ingredient.label,
        quantity,
        unit: ingredient.costUnit,
      });
      combined.set(key, entry);
    }
  }

  let basketTotal = 0;
  const rows = Array.from(combined.values())
    .sort((left, right) => left.product.name.localeCompare(right.product.name))
    .map((entry): ShoppingRow => {
      const basket = basketFor(entry.product, entry.quantity);
      basketTotal += basket.cost;
      return { ...entry, packageCount: basket.packageCount, basketCost: basket.cost };
    });

  return { rows, usedTotal, basketTotal };
}
