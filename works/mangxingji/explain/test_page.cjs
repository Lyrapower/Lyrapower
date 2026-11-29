// Browser test for how-python-runs: every example steps to the end, the final variables on screen equal the
// generated data, keyboard and autoplay work, no page errors, and no horizontal scroll at phone width.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(process.argv[2]);
const shots = process.argv[3];
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const browser = await chromium.launch();
  for (const [w, h, tag] of [[1280, 900, 'desktop'], [390, 844, 'phone']]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await page.goto(file);
    const data = await page.evaluate(() => DATA);
    ok(data.examples.length === 5, `${tag}: 5 examples loaded (python ${data.python})`);
    for (let i = 0; i < data.examples.length; i++) {
      const E = data.examples[i];
      await page.click(`.tab[data-i="${i}"]`);
      for (let s = 1; s < E.steps.length; s++) await page.click('#next');
      const pos = await page.textContent('#pos');
      ok(pos === `${E.steps.length} / ${E.steps.length}`, `${tag} ${E.id}: reached last step (${pos})`);
      const ns = await page.$$eval('#ns tr', rows => Object.fromEntries(rows.map(r => [r.cells[0].textContent, r.cells[1].textContent])));
      const want = E.steps[E.steps.length - 1].ns;
      ok(JSON.stringify(ns) === JSON.stringify(want), `${tag} ${E.id}: final variables ${JSON.stringify(ns)}`);
      ok(await page.isDisabled('#next'), `${tag} ${E.id}: next disabled at end`);
      ok((await page.textContent('#note')).length > 5, `${tag} ${E.id}: closing note shown`);
    }
    // ifexp: skipped rows are struck through after the jump
    await page.click('.tab[data-i="2"]');
    for (let s = 0; s < 4; s++) await page.click('#next');
    ok((await page.$$('#code tr.skip')).length === 3, `${tag} ifexp: 3 skipped rows after the jump`);
    // highlight: arith step 3 (BINARY_OP *) marks price * qty in source and the BinOp * node
    await page.click('.tab[data-i="0"]'); for (let s = 0; s < 3; s++) await page.click('#next');
    const hi = await page.$$eval('#src span.on', s => s.map(x => x.textContent).join(''));
    ok(hi === 'price * qty', `${tag} arith: source highlight "${hi}"`);
    ok((await page.textContent('#tree .node.on')) === 'BinOp *', `${tag} arith: tree node BinOp * highlighted`);
    // keyboard
    await page.click('#first'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    ok((await page.textContent('#pos')).startsWith('3 /'), `${tag}: arrow keys step`);
    // deep link
    await page.goto(file + '#swap'); ok((await page.getAttribute('.tab[data-i="3"]', 'aria-selected')) === 'true', `${tag}: #swap deep link opens example 4`);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(sw <= 0, `${tag}: no horizontal page scroll (${sw})`);
    ok(errs.length === 0, `${tag}: no page errors ${errs.join(' | ')}`);
    if (shots) { await page.goto(file + '#call'); for (let s = 0; s < 6; s++) await page.click('#next'); await page.screenshot({ path: `${shots}/hpr_${tag}.png`, fullPage: true }); }
    await page.close();
  }
  // autoplay runs to the end
  const page = await browser.newPage(); await page.goto(file + '#arith'); await page.click('#play');
  await page.waitForFunction(() => document.getElementById('pos').textContent === '8 / 8', null, { timeout: 15000 }).then(() => ok(true, 'autoplay reaches the end'), () => ok(false, 'autoplay reaches the end'));
  await browser.close();
  console.log(fails ? `${fails} FAILED` : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
