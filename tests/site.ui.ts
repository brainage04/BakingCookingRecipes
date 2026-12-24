import { checkStaticSite } from '@brainage04/web-ui-checks/static-site';

checkStaticSite({
  expectedChanges: [
    // An option adds or removes rows of the cost table, which moves what is below the table.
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
    // Cards in one row share its height when the options in one of them open.
    '.shopping-batches > *',
    '.shopping-batches details',
  ],
});
