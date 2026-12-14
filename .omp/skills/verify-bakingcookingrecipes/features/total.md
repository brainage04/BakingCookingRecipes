# Used ingredient cost

The used cost rises when another batch is included.

## Sub-features

- `total-baseline` reads the initial amount.
- `total-update` displays the new amount.

## How to get to it (user POV)

Read **Used ingredient cost** on `/shopping-list/`.

## Driving it with Playwright

Preconditions: Wait for ingredient rows before reading.

- **Compare.** Read `#used-cost-output` before and after doubling cookies. Require an increase and compare the second amount with `total.png`.

## Gotchas

Basket estimate includes pack rounding. Read the used cost instead.
