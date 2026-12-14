---
name: verify-bakingcookingrecipes
description: Verify BakingCookingRecipes combined shopping list navigation, cookie batches and cost recalculation.
---

# BakingCookingRecipes verification

## Doctor

Run `nomad-heavy --status` and `test -x .omp/skills/verify-bakingcookingrecipes/drive && test ! -e verify-proof && test ! -e dist` in a fresh disposable checkout. Require an eligible node with Nix and Node 24. Use a separate checkout for each run. Repeat after errors.

## Launch

```bash
root=~/agent-work/"${TASK:?set TASK to the task name}"/verify/BakingCookingRecipes
mkdir -p "$root"
proof=$(mktemp -d "$root/shopping-cookies-total.XXXXXX")
nomad-heavy --mem 2G --checkout "$PWD" --fetch verify-proof -- nix shell nixpkgs#chromium -c .omp/skills/verify-bakingcookingrecipes/drive >"$proof/run.log" 2>&1
```

Look for `Loaded BakingCookingRecipes`. The helper installs Playwright Core in scratch and starts sandboxed headless Chromium with a fresh profile.

## Drive

Follow **Open combined shopping list**, double the cookie batches and inspect the used cost. Playwright serves the built files at `http://127.0.0.1/` without opening a port. External page requests are blocked. Read `skill://verify-bakingcookingrecipes/features/README.md` for individual checks.

## Evidence

Require exit zero and `Verified BakingCookingRecipes` in the log. Compare the two amounts after `Cookie batches 1 to 2`. Require a larger second amount and match it to `total.png` and `total.aria`.

## Cleanup

The helper closes Chromium and removes its temporary dependencies. Move even partial output with `mv verify-proof "$proof/"`. Check `test -s "$proof"/verify-proof/*.aria` and inspect each image there before discarding the checkout.
