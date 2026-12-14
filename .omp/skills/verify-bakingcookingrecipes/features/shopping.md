# Combined shopping list

Open one list for multiple recipes.

## Sub-features

- `shopping-entry` links from the home page.
- `shopping-rows` lists ingredients.

## How to get to it (user POV)

Choose **Open combined shopping list** on `/`.

## Driving it with Playwright

Preconditions: Build the default recipe collection.

- **Open.** Follow the card to `/shopping-list/`. Require a visible row in `#shopping-rows`.

## Gotchas

The recipe cards lead to individual calculators instead.
