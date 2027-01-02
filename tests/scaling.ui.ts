import { expect, test } from '@playwright/test';

test('the ingredient table and basket use the same bounded chicken amount', async ({ page }) => {
  await page.goto('/butter-chicken/');
  const chicken = page.locator('#option-chickenGrams');
  const row = page.locator('#ingredient-rows tr').filter({ hasText: 'Raw chicken breast' });
  await expect(row).toContainText('1576g');
  await chicken.fill('3000');
  await chicken.blur();
  await expect(chicken).toHaveValue('2500');
  await expect(row).toContainText('2500g');
  const perContainer = await page.locator('#calories-serving-output').innerText();
  const macros = await page.locator('#macros-serving-output').innerText();
  await page.locator('#batch-input').fill('0.5');
  await expect(row).toContainText('1250g');
  await expect(page.locator('#servings-output')).toHaveText('2.5');
  await expect(page.locator('#calories-serving-output')).toHaveText(perContainer);
  await expect(page.locator('#macros-serving-output')).toHaveText(macros);

  await page.goto('/shopping-list/');
  await page.locator('[data-recipe-options="butter-chicken"] summary').click();
  const grams = page.locator('#shopping-butter-chicken-chickenGrams');
  await grams.fill('3000');
  await grams.blur();
  await expect(grams).toHaveValue('2500');
  await page.locator('#batch-butter-chicken').fill('0.5');
  await expect(page.locator('#shopping-rows')).toContainText('Raw chicken breast · 1250g');
});

test('doubling cookies from the home page increases the combined used cost', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Open combined shopping list/ }).click();
  const cost = page.locator('#used-cost-output');
  await expect(cost).toHaveText(/\$[0-9]/);
  const amount = async () => Number((await cost.innerText()).replace(/[^0-9.]/g, ''));
  const original = await amount();
  await page.locator('#batch-cookies').fill('2');
  expect(await amount()).toBeGreaterThan(original);
});
