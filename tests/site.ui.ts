import { checkStaticSite } from '@brainage04/web-ui-checks/static-site';

checkStaticSite({
  // An option adds or removes rows of the cost table, which moves what is below the table.
  expectedChanges: [
    'main',
    '.site-stack',
    '#calculator',
    '#shopping-list',
    '.table-wrap',
    '.table-wrap *',
    '#calculator ~ *',
    '#calculator ~ * *',
    'footer',
    'footer *',
  ],
});
