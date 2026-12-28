/* P2.12 顺手修的小毛病 */
const C = 'css/style.css';
export default [
  [C, `.sub{min-height:44px;white-space:nowrap;`, `.sub{min-height:44px;min-width:44px;white-space:nowrap;`],
  [C, `#bar{position:fixed;inset:0;z-index:10;overflow:hidden}`, `#bar{position:fixed;inset:0;z-index:10;overflow:hidden;overflow:clip}`],
];
