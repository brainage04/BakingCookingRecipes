import type { SiteConfig } from '@brainage04/astro-shell/config';
import { recipes } from './data/recipes';

export const siteConfig = {
  siteName: 'Baking Cooking Recipes',
  drawerTitle: false,
  description: 'Recipe batch scalers, Woolworths cost calculators, substitutions, and bake notes.',
  navItems: [
    { name: 'Home', href: '/', pinned: true },
    ...recipes.map((recipe) => ({ name: recipe.navTitle, href: `/${recipe.slug}/` })),
    { name: 'Shopping list', href: '/shopping-list/', pinned: true },
    { name: 'Main site', href: 'https://brainage04.github.io/', external: true, pinned: true },
  ],
  sourceHref: 'https://github.com/brainage04/BakingCookingRecipes',
  faviconHref: '/pfp.webp',
  faviconType: 'image/webp',
  themeColor: '#171218',
  themeColorLight: '#fbf5f8',
  ownerHref: 'https://github.com/brainage04',
  ownerName: 'brainage04',
} as const satisfies SiteConfig;
