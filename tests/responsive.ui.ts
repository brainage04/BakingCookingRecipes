import { expect, test, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  // The first width where data tables scroll sideways instead of stacking.
  { name: 'small tablet', width: 641, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
] as const;

/** Layout defects a customer would see as sideways scrolling, clipped controls or overlapping cards. */
async function layoutViolations(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const issues: string[] = [];
    const viewportWidth = document.documentElement.clientWidth;
    const describe = (element: Element) => {
      const className =
        typeof element.className === 'string' ? element.className.trim().split(/\s+/).filter(Boolean).join('.') : '';
      return `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${className ? `.${className}` : ''}`;
    };
    const isVisible = (element: Element) => {
      if (element.closest('.sr-only')) return false;
      if (element.closest('details:not([open])')) return false;
      const style = getComputedStyle(element);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const insideHorizontalScroller = (element: Element) => {
      const scroller = element.closest('.table-wrap');
      if (!scroller) return false;
      const overflow = getComputedStyle(scroller).overflowX;
      return overflow === 'auto' || overflow === 'scroll';
    };
    const fitsViewport = (element: Element, rect: DOMRect) => {
      if (rect.left >= -1 && rect.right <= viewportWidth + 1) return true;
      issues.push(
        `${describe(element)} extends outside the ${viewportWidth}px viewport [${rect.left.toFixed(1)}, ${rect.right.toFixed(1)}]`,
      );
      return false;
    };

    if (document.documentElement.scrollWidth > viewportWidth + 1) {
      issues.push(
        `page scrolls sideways: ${document.documentElement.scrollWidth}px wide in a ${viewportWidth}px viewport`,
      );
    }

    for (const element of document.querySelectorAll(
      '.terminal-panel, .control-card, .stat-card, .recipe-card, .shopping-controls, .shopping-batches, .shopping-summary, .table-wrap',
    )) {
      if (!isVisible(element)) continue;
      fitsViewport(element, element.getBoundingClientRect());
    }

    for (const element of document.querySelectorAll(
      'input:not([type="hidden"]), select, button, summary, output, .option-field, .field, .option-check, .toggle-list label, td a',
    )) {
      if (!isVisible(element) || insideHorizontalScroller(element)) continue;
      const rect = element.getBoundingClientRect();
      if (!fitsViewport(element, rect)) continue;
      const card = element.closest('.control-card, .stat-card');
      if (!card) continue;
      const cardRect = card.getBoundingClientRect();
      if (rect.left < cardRect.left - 1 || rect.right > cardRect.right + 1) {
        issues.push(
          `${describe(element)} is clipped by ${describe(card)} [${rect.left.toFixed(1)}, ${rect.right.toFixed(1)}] inside [${cardRect.left.toFixed(1)}, ${cardRect.right.toFixed(1)}]`,
        );
      }
    }

    for (const element of document.querySelectorAll(
      '.stat-card output, .field > span, .option-check > span, summary, .stat-card > span, .stat-card > small',
    )) {
      if (!isVisible(element)) continue;
      const card = element.closest('.control-card, .stat-card');
      if (!card) continue;
      const rect = element.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      if (rect.left < cardRect.left - 1 || rect.right > cardRect.right + 1) {
        issues.push(
          `${describe(element)} overflows ${describe(card)}: "${(element.textContent ?? '').trim().slice(0, 40)}" [${rect.left.toFixed(1)}, ${rect.right.toFixed(1)}] inside [${cardRect.left.toFixed(1)}, ${cardRect.right.toFixed(1)}]`,
        );
      }
    }

    for (const wrap of document.querySelectorAll('.table-wrap')) {
      if (!isVisible(wrap)) continue;
      const wrapRect = wrap.getBoundingClientRect();
      if (getComputedStyle(wrap).overflowX !== 'visible') continue;
      for (const descendant of wrap.querySelectorAll('td, td a, td div, td ul, td li, td span')) {
        if (!isVisible(descendant) || insideHorizontalScroller(descendant)) continue;
        const rect = descendant.getBoundingClientRect();
        if (rect.left < wrapRect.left - 1 || rect.right > wrapRect.right + 1) {
          issues.push(
            `${describe(descendant)} extends outside the stacked table [${rect.left.toFixed(1)}, ${rect.right.toFixed(1)}] inside [${wrapRect.left.toFixed(1)}, ${wrapRect.right.toFixed(1)}]`,
          );
        }
      }
    }

    for (const selector of [
      '.calculator-grid',
      '.option-list',
      '.shopping-controls',
      '.shopping-batches',
      '.shopping-summary',
      '.recipe-grid',
    ]) {
      for (const parent of document.querySelectorAll(selector)) {
        const children = [...parent.children].filter(isVisible);
        for (const [index, first] of children.entries()) {
          const a = first.getBoundingClientRect();
          for (const second of children.slice(index + 1)) {
            const b = second.getBoundingClientRect();
            const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (overlapX > 1 && overlapY > 1) {
              issues.push(
                `${selector} children ${describe(first)} and ${describe(second)} overlap by ${overlapX.toFixed(1)}x${overlapY.toFixed(1)}`,
              );
            }
          }
        }
      }
    }

    return [...new Set(issues)];
  });
}

async function settle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

for (const viewport of VIEWPORTS) {
  test(`cookie calculator layout and controls fit at ${viewport.name} ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/cookies/');
    await expect(page.locator('#ingredient-rows tr').first()).toBeVisible();
    await settle(page);
    expect(await layoutViolations(page)).toEqual([]);

    const servingsBefore = (await page.locator('#servings-output').textContent()) ?? '';
    const costBefore = (await page.locator('#used-cost-output').textContent()) ?? '';
    await page.locator('#batch-input').fill('12');
    await page.locator('#calculator .option-list input[type="checkbox"]').first().check();
    const alternative = page.locator('#calculator .toggle-list input[type="checkbox"]').first();
    if (await alternative.isChecked()) await alternative.uncheck();
    else await alternative.check();

    await expect(page.locator('#servings-output')).not.toHaveText(servingsBefore);
    await expect(page.locator('#used-cost-output')).not.toHaveText(costBefore);
    expect(await layoutViolations(page)).toEqual([]);
  });

  test(`meal calculator layout and controls fit at ${viewport.name} ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/butter-chicken/');
    await expect(page.locator('#ingredient-rows tr').first()).toBeVisible();
    await settle(page);
    expect(await layoutViolations(page)).toEqual([]);

    const servingsBefore = (await page.locator('#servings-output').textContent()) ?? '';
    const costBefore = (await page.locator('#used-cost-output').textContent()) ?? '';
    await page.locator('#batch-input').fill('12');
    await page.locator('#calculator input[type="radio"][value="tikka"]').check();
    await page.locator('#option-chickenGrams').fill('2000');
    await page.locator('#option-spinach').check();

    await expect(page.locator('#servings-output')).not.toHaveText(servingsBefore);
    await expect(page.locator('#used-cost-output')).not.toHaveText(costBefore);
    expect(await layoutViolations(page)).toEqual([]);
  });

  test(`shopping list layout and controls fit at ${viewport.name} ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/shopping-list/');
    await expect(page.locator('#shopping-rows tr').first()).toBeVisible();
    await settle(page);
    expect(await layoutViolations(page)).toEqual([]);

    const costBefore = (await page.locator('#used-cost-output').textContent()) ?? '';
    await page.locator('#batch-cookies').fill('4');
    await page.locator('#batch-butter-chicken').fill('12');

    const cookieDetails = page.locator('[data-recipe-options="cookies"] details');
    const mealDetails = page.locator('[data-recipe-options="butter-chicken"] details');
    await cookieDetails.locator('summary').click();
    await mealDetails.locator('summary').click();
    await expect(cookieDetails).toHaveJSProperty('open', true);
    await expect(mealDetails).toHaveJSProperty('open', true);
    await page.locator('#shopping-cookies-lowerButter').check();
    await page.locator('input[name="shopping-butter-chicken-kit"][value="tikka"]').check();
    await page.locator('#shopping-butter-chicken-chickenGrams').fill('2000');
    await page.locator('#shopping-butter-chicken-spinach').check();
    const alternative = page.locator('.shopping-toggles input').first();
    if (await alternative.isChecked()) await alternative.uncheck();
    else await alternative.check();

    await expect(page.locator('#used-cost-output')).not.toHaveText(costBefore);
    expect(await layoutViolations(page)).toEqual([]);
  });
}
