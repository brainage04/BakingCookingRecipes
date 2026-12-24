import { checkStaticSite } from '@brainage04/web-ui-checks/static-site';

/** An amount or an option rewrites the rows of the cost table, which moves what is below the table. */
const costTable = [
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
];

checkStaticSite({
  expectedChanges: [
    { controls: 'main :is(input, select)', changes: costTable },
    // Cards in one row share its height when the options in one of them open.
    { controls: '.shopping-batches summary', changes: ['.shopping-batches > *', '.shopping-batches details'] },
  ],
});
