# Cookie batch count

Scale the cookie contribution without editing other recipes.

## Sub-features

- `cookies-initial` shows one batch.
- `cookies-double` selects two batches.

## How to get to it (user POV)

Find the cookie input under **Recipe batch counts**.

## Driving it with Playwright

Preconditions: Start with a fresh shopping list.

- **Double.** Check `#batch-cookies` starts at `1`. Fill `2` and leave the field. Check the input in `total.aria`.

## Gotchas

Other recipes still contribute to the total.
