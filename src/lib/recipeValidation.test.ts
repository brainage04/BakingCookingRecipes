import { describe, expect, it } from 'vitest';
import { recipes, type RecipePageData } from '../data/recipes';
import type { OptionState, OptionValue, ProductChoice, RecipeOption } from '../data/types';
import { calculateRecipe, calculateShoppingList, resolveIngredients } from './calculations';

function values(option: RecipeOption): OptionValue[] {
  if (option.kind === 'toggle') return [false, true];
  if (option.kind === 'choice') return option.choices.map((choice) => choice.value);
  return [...new Set([option.min, option.defaultValue, option.max ?? (option.defaultValue || 40) * 2])];
}

function combinations<T extends OptionValue>(fields: [string, T[]][]): Record<string, T>[] {
  let combinations: Record<string, T>[] = [{}];
  for (const [key, choices] of fields) {
    combinations = combinations.flatMap((state) => choices.map((value) => ({ ...state, [key]: value })));
  }
  return combinations;
}

function checkProduct(product: ProductChoice) {
  expect(product.id).not.toBe('');
  expect(product.url).toMatch(/^https:\/\//);
  expect(product.packageQuantity).toBeGreaterThan(0);
  expect(Number.isFinite(product.packageQuantity)).toBe(true);
  expect(product.priceAud).toBeGreaterThanOrEqual(0);
  expect(Number.isFinite(product.priceAud)).toBe(true);
  if (product.kcalPer100g !== null) {
    expect(product.kcalPer100g).toBeGreaterThanOrEqual(0);
    expect(Number.isFinite(product.kcalPer100g)).toBe(true);
    const panel = product.nutritionNote?.match(/Panel per .*?: ([\d.]+)kJ/);
    if (panel) expect(product.kcalPer100g, product.name).toBeCloseTo(Number(panel[1]) / 4.184, 8);
  }
  if (product.macrosPer100g) {
    const grams = Object.values(product.macrosPer100g);
    for (const amount of grams) expect(amount).toBeGreaterThanOrEqual(0);
    expect(grams.reduce((sum, value) => sum + value, 0)).toBeLessThanOrEqual(100.01);
  }
}

it('uses one price, package and nutrition panel per product across recipes', () => {
  const byId = new Map<string, ProductChoice>();
  for (const recipe of recipes) {
    for (const ingredient of recipe.ingredients) {
      for (const product of Object.values(ingredient.products)) {
        checkProduct(product);
        expect(product.packageUnit).toBe(ingredient.costUnit);
        const previous = byId.get(product.id);
        if (!previous) {
          byId.set(product.id, product);
          continue;
        }
        const { name, packageUnit, packageQuantity, priceAud, unitPriceLabel, url } = previous;
        expect(product, product.id).toMatchObject({
          name,
          packageUnit,
          packageQuantity,
          priceAud,
          unitPriceLabel,
          url,
        });
        // A yolk and a whole egg use different panels but are purchased in one carton.
        if (packageUnit !== 'egg') {
          expect(product.kcalPer100g, name).toBe(previous.kcalPer100g);
          expect(product.macrosPer100g, name).toEqual(previous.macrosPer100g);
        }
      }
    }
  }
  expect(byId.get('251041')?.kcalPer100g).toBeCloseTo(104 / 4.184, 8);
  expect(byId.get('251041')?.macrosPer100g).toEqual({ protein: 0, carbohydrates: 5.9, fat: 0 });
});

it('has one route per recipe', () => {
  expect(new Set(recipes.map((recipe) => recipe.slug)).size).toBe(recipes.length);
});

function checkBranches(recipe: RecipePageData, state: OptionState, alternatives: Record<string, boolean>) {
  const ingredients = resolveIngredients(recipe.ingredients, recipe.options, state);
  const batches = 1.5;
  const result = calculateRecipe(
    ingredients,
    recipe.alternativeControls,
    alternatives,
    batches,
    recipe.servingsPerBatch,
  );
  const list = calculateShoppingList(
    [{ ...recipe, title: recipe.cardTitle }],
    { [recipe.slug]: batches },
    alternatives,
    { [recipe.slug]: state },
  );
  expect(result.servings).toBe(recipe.servingsPerBatch * batches);
  expect(list.usedTotal).toBeCloseTo(result.usedTotal, 8);
  expect(list.basketTotal).toBeCloseTo(result.basketTotal, 8);
  expect(list.basketTotal + 1e-8).toBeGreaterThanOrEqual(result.usedTotal);
  for (const row of list.rows) {
    expect(row.quantity).toBeGreaterThan((row.packageCount - 1) * row.product.packageQuantity);
    expect(row.quantity).toBeLessThanOrEqual(row.packageCount * row.product.packageQuantity + 1e-8);
  }
  const total = (value: (product: ProductChoice) => number) =>
    result.rows.reduce((sum, row) => sum + (value(row.product) * row.ingredient.batchGrams * batches) / 100, 0);
  expect(result.massGrams).toBeCloseTo(
    total(() => 100),
    8,
  );
  const energy = total((product) => product.kcalPer100g ?? 0);
  expect(result.caloriesPerBatch * batches).toBeCloseTo(energy, 8);
  expect(result.caloriesPerServing * result.servings).toBeCloseTo(energy, 8);
  for (const macro of ['protein', 'carbohydrates', 'fat'] as const) {
    const grams = total((product) => product.macrosPer100g?.[macro] ?? 0);
    expect(result.macrosPerBatch[macro] * batches).toBeCloseTo(grams, 8);
    expect(result.macrosPerServing[macro] * result.servings).toBeCloseTo(grams, 8);
  }
}

for (const recipe of recipes) {
  describe(recipe.slug, () => {
    const options = recipe.options ?? [];
    it('has valid units, servings, option references and defaults', () => {
      expect(recipe.servingsPerBatch).toBeGreaterThan(0);
      expect(Number.isInteger(recipe.servingsPerBatch)).toBe(true);
      expect(new Set(recipe.ingredients.map((item) => item.key)).size).toBe(recipe.ingredients.length);
      const byKey = new Map(options.map((option) => [option.key, option]));
      expect(byKey.size).toBe(options.length);
      for (const option of options) {
        if (option.kind === 'choice') {
          expect(new Set(values(option)).size).toBe(option.choices.length);
          expect(values(option)).toContain(option.defaultValue);
        } else if (option.kind === 'amount') {
          expect(option.min).toBeGreaterThanOrEqual(0);
          expect(option.defaultValue).toBeGreaterThanOrEqual(option.min);
          expect(option.defaultValue).toBeLessThanOrEqual(option.max ?? Number.MAX_SAFE_INTEGER);
        }
      }
      for (const control of recipe.alternativeControls) {
        expect(recipe.ingredients.some((item) => item.products[control.productKey])).toBe(true);
      }
      for (const item of recipe.ingredients) {
        for (const quantity of [item.metricQuantity, item.costQuantity, item.batchGrams]) {
          expect(Number.isFinite(quantity)).toBe(true);
          expect(quantity).toBeGreaterThanOrEqual(0);
        }
        if (item.perUnitOf) expect(byKey.get(item.perUnitOf)?.kind).toBe('amount');
        if (item.when) {
          const option = byKey.get(item.when.option);
          if (!option || option.kind === 'amount') throw new Error(`Missing choice for ${item.key}`);
          expect(values(option)).toContain(item.when.equals);
        }
      }
    });

    it('preserves nutrition and covers purchases across every choice and substitution at fractional scale', () => {
      const states = combinations(options.map((option) => [option.key, values(option)]));
      const swaps = combinations<boolean>(recipe.alternativeControls.map((control) => [control.key, [true, false]]));
      for (const state of states) for (const alternatives of swaps) checkBranches(recipe, state, alternatives);
    });
  });
}
