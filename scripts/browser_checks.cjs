/* Real-browser acceptance checks against the generated production site. */
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const server = spawn('python3', ['-m', 'http.server', '8765', '--directory', process.argv[2] || 'public'], { stdio: 'ignore' });
const base = 'http://127.0.0.1:8765';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
  let browser;
  let page;
  try {
    for (let i=0;i<40;i++) { try { if ((await fetch(base)).ok) break; } catch (_) {} await sleep(100); }
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400 && response.url().startsWith(base)) errors.push(`${response.status()} ${response.url()}`); });
    const visible = () => page.locator('[data-item]:visible');
    await page.goto(`${base}/projects/`);
    const feed = await (await page.request.get(base+'/projects/index.xml')).text();
    const published = (feed.match(/<item>/g)||[]).length;
    const study = page.locator('[data-item][data-title="Quantifying the Tunnel"]');
    let featuredCount;
    // Compare against the published feed so adding a project does not break the checks.
    {
      await page.locator('form[role=search]').waitFor({ state:'visible' });
      assert.ok(published >= 1);
      assert.equal(await visible().count(), published, 'only publishable projects are listed');
      featuredCount = await page.locator('[data-item][data-featured=true][data-status=Completed]').count();
      const completed = await page.locator('[data-item][data-status=Completed]').count();
      assert.equal(await page.locator('.more-filters').isVisible(), published > 1);
      await page.getByRole('searchbox').fill('tunnel');
      assert.ok(await study.isVisible());
      await page.getByRole('searchbox').fill('no-matching-study-7392');
      await page.locator('[data-empty]').waitFor({state:'visible'});
      await page.getByRole('button', {name:'Clear filters', exact:true}).first().click();
      assert.equal(await visible().count(), published);
      // Deep links must still work, even when a single result hides the filter menu.
      await page.goto(base+'/projects/?sort=featured');
      await page.locator('form[role=search]').waitFor({state:'visible'});
      const career = page.getByRole('button', {name:'Sports Analytics', exact:true});
      if (await career.count()) await career.click();
      else await page.getByLabel('Career relevance', {exact:true}).selectOption('Sports Analytics');
      assert.match(page.url(), /career=Sports\+Analytics/);
      await page.reload();
      await page.locator('form[role=search]').waitFor({state:'visible'});
      if (await career.count()) {
        assert.equal(await career.getAttribute('aria-pressed'), 'true');
        await page.getByRole('button', {name:'All roles'}).click();
      } else {
        await page.getByLabel('Career relevance', {exact:true}).selectOption('');
      }
      assert.ok(!page.url().includes('career='));
      await page.getByLabel('Status', {exact:true}).selectOption('Completed');
      assert.equal(await visible().count(), completed);
      assert.match(page.url(), /status=Completed/);
      await page.reload();
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.equal(await visible().count(), completed, 'shared filters restore');
      await page.getByRole('button', {name:'Clear filters', exact:true}).first().click();
      await page.getByLabel('Sort', {exact:true}).selectOption('az');
      const titles = await visible().evaluateAll(items => items.map(el=>el.dataset.title));
      assert.deepEqual(titles,[...titles].sort((a,b) => a.localeCompare(b)));
      await page.getByRole('button', {name:'Copy filtered link'}).click();
      assert.match(await page.evaluate(() => navigator.clipboard.readText()), /sort=az/);
      await page.goto(base+'/projects/?category=no-matching-category-7392');
      await page.locator('[data-empty]').waitFor({state:'visible'});
      assert.equal(await visible().count(), 0, 'unsupported category cannot fabricate work');
      await page.locator('[data-empty]').getByRole('button', {name:'Clear filters'}).click();
      assert.equal(await visible().count(), published);
      await page.goto(base+'/projects/?career=Business+Analytics&method=Statistical+Modeling');
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.ok(await study.isVisible());
      await page.goto(`${base}/projects/?q=%3Cscript%3Ealert%281%29%3C%2Fscript%3E`);
      await page.locator('[data-empty]').waitFor({state:'visible'});
    }
    // Research search runs only once posts are published; until then the section is hidden site-wide.
    const researchPosts = await (await page.request.get(`${base}/blog/index.xml`)).text();
    if (researchPosts.includes('<item>')) {
      await page.goto(`${base}/blog/?q=Statcast`);
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.ok(await visible().count() >= 1);
    } else {
      await page.goto(base);
      assert.equal(await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:/^Research/}).count(),0,'empty research section is hidden');
    }
    await page.goto(base);
    assert.equal(await page.locator('.project-card').count(),Math.min(featuredCount,6),'only completed work is featured');
    assert.equal(await page.locator('.project-card .status-label').filter({hasText:'Ongoing'}).count(),0);
    // A hiring reviewer can reach either sport and the featured study directly.
    assert.ok(!(await page.locator('main').innerText()).includes('25.3%'));
    for (const sport of ['basketball','baseball']) {
      await page.goto(base);
      await page.locator('.sport-band a[href$="#'+sport+'"]').click();
      await page.waitForURL(base+'/experience/#'+sport);
      const group=page.locator('.experience-group:has(#'+sport+')');
      assert.ok(await group.locator('.experience-row').count() >= 2);
      assert.equal(await page.locator('h2:target').getAttribute('id'),sport);
    }
    const publicLink=page.locator('.experience-group:has(#baseball) .sport-heading a');
    assert.ok(await publicLink.isVisible());
    await publicLink.click();
    assert.match(page.url(), /projects\/(pitch-tunneling\/|\?sport=Baseball)/);
    await page.goto(base+'/projects/?q=no-matching-study-7392');
    await page.locator('[data-empty]').waitFor({state:'visible'});
    assert.ok(await page.locator('.team-referral a[href$="#basketball"]').isVisible());
    await page.goto(base);
    const feature=page.locator('.hero .button').first();
    if (await page.locator('.project-card').count()===1) {
      assert.equal(await feature.getAttribute('href'),await page.locator('.project-card h3 a').getAttribute('href'));
    }
    await page.goto(base+'/projects/pitch-tunneling/');
    assert.ok(await page.locator('.article-footer a[href$="#baseball"]').isVisible());
    for(const id of ['question','data-and-method','result','implication','my-role']) {
      assert.equal(await page.locator('.article-body #'+id).count(),1);
    }
    assert.equal(await page.locator('.executive-summary .case-limits').count(),1);
    assert.equal(await page.locator('.project-facts dt').first().innerText(),'My role');
    assert.ok((await page.locator('#result + .lead').innerText()).includes('25.3%'));
    fs.mkdirSync('test-artifacts',{recursive:true});
    const cover = page.locator('.report-visual');
    assert.equal(await cover.locator('[data-view]:visible').count(),1);
    await cover.getByRole('button',{name:'Close',exact:true}).press('Enter');
    assert.match(await cover.locator('img:visible').getAttribute('src'),/plate-close/);
    await page.locator('.report-jump a[href="#result"]').click();
    assert.equal(new URL(page.url()).hash,'#result');
    const recommendation = page.locator('.decision-report .executive-summary');
    assert.ok(await recommendation.locator('#summary-heading').isVisible());
    assert.equal(await recommendation.locator('.decision-summary dd').count(), 3);
    assert.doesNotMatch(await recommendation.innerText(), /25\.3%/);
    const scenarios = page.locator('.scenarios').first();
    assert.equal(await scenarios.locator('figure:visible').count(),1);
    await scenarios.getByRole('button',{name:'Missed high'}).press('Enter');
    assert.match(await scenarios.locator('figure:visible img').getAttribute('src'), /missed-high/);
    assert.match(await scenarios.locator('figure:visible h3').innerText(), /command/i);
    await scenarios.screenshot({path:'test-artifacts/target-comparison.png'});
    await page.emulateMedia({media:'print'});
    assert.equal(await scenarios.locator('figure:visible').count(),2);
    await page.emulateMedia({media:null});
    assert.equal(await scenarios.locator('figure:visible').count(),1);
    await scenarios.getByRole('button',{name:'On target'}).click();
    await page.locator('.report-jump a[href="#implication"]').click();
    assert.equal(new URL(page.url()).hash, '#implication');
    const folds = page.locator('.report-detail');
    const openState = () => folds.evaluateAll(items=>items.map(item=>item.open));
    const initialState = await openState();
    const firstFold = folds.first();
    await firstFold.locator('summary').click();
    assert.equal(await firstFold.locator('p').first().isVisible(),!initialState[0]);
    await firstFold.locator('summary').click();
    assert.deepEqual(await openState(),initialState);
    // Capture print styles explicitly, even if a previous interaction emulated screen media.
    const printReport = async path => {
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('.mast:visible').count(),0);
      await page.pdf({path:'test-artifacts/'+path,format:'Letter',preferCSSPageSize:true});
      await page.emulateMedia({media:null});
    };
    await printReport('print-check.pdf');
    assert.deepEqual(await openState(),initialState);
    const demoPath = '/simulations/pitch-tunneling/';
    await page.locator('.switch a[href="'+demoPath+'"]').click();
    await page.waitForURL(base + demoPath);
    assert.equal(await page.locator('.demo').innerText(),'Simulated data');
    assert.ok(await page.locator('meta[name=robots]').getAttribute('content').then(x=>x.includes('noindex')));
    await printReport('simulation-print.pdf');
    const bars = page.locator('.report-chart').first();
    for (const name of ['Fastball','Slider','Changeup','All']) {
      await bars.getByRole('button',{name,exact:true}).click();
      assert.equal(await bars.locator('[data-view]:visible').count(),1);
      assert.equal(await bars.locator('[data-view]:visible .plot').count(),3);
      assert.ok(await bars.locator('[data-view]:visible .ticks span').evaluateAll(ticks=>
        ticks.length===5 && ticks.every(t=>t.clientHeight<2*parseFloat(getComputedStyle(t).lineHeight))));
    }
    await bars.locator('[data-view]:visible summary').click();
    assert.equal(await bars.locator('tbody tr:visible').count(),3);
    const csv = await page.request.get(base + await page.locator('.file a').getAttribute('href'));
    assert.equal((await csv.text()).trim().split('\n').length,12001);
    await page.locator('.switch a[href="/projects/pitch-tunneling/"]').click();
    await page.waitForURL(base+'/projects/pitch-tunneling/');
    await page.goto(base+'/projects/?q=Plate+Distance+Differential');
    assert.ok(await page.locator('[data-item]:visible a[href$="/pitch-tunneling/"]').count()>0);
    await require('../tests/report_checks.cjs')(page,base);
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.locator('.hero-art').evaluate(img => img.naturalWidth > 0), 'responsive hero loads');
    assert.ok(await page.evaluate(() => [...document.fonts].some(face => face.family==='Inter' && face.status==='loaded')), 'local typeface loads');
    const paths=['/','/projects/','/projects/pitch-tunneling/',demoPath,'/about/','/experience/','/resume/','/contact/'];
    const results=[];
    for (const width of [320,390,768,1024,1440,1920]) {
      await page.setViewportSize({width,height:1000});
      for (const path of paths) {
        await page.goto(base+path);
        await page.evaluate(() => document.fonts.ready);
        const sizes=await page.evaluate(() => ({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
        if (path==='/projects/pitch-tunneling/') {
          const table = page.locator('.decision-report .table-scroll').first();
          assert.ok(await page.locator('#summary-heading').evaluate(t=>t.clientHeight < 2.1*parseFloat(getComputedStyle(t).lineHeight)), 'Recommendation fits two lines at '+width);
          if (width===320 || width===768) await page.locator('.hero').screenshot({path:'test-artifacts/brief-'+width+'.png'});
          assert.ok(await table.evaluate(el=>el.scrollWidth<=el.clientWidth+1), 'Decision table fits the screen');
          assert.ok(await table.locator('td').first().getAttribute('data-field'));
        }
        if (path===demoPath) {
          const tick = page.locator('.comparison:visible .ticks span').last();
          assert.equal(await tick.innerText(),'40%');
          assert.ok(await tick.evaluate(t=>t.clientHeight<2*parseFloat(getComputedStyle(t).lineHeight)), 'axis end label stays on one line');
        }
        assert.ok(sizes.scroll <= sizes.client+1, `${path} overflows at ${width}: ${JSON.stringify(sizes)}`);
      }
      if (width === 390 || width === 1440) {
        for (const path of paths) {
          await page.goto(base+path);
          await page.screenshot({path:`test-artifacts/${path.split('/').filter(Boolean).join('-') || 'home'}-${width}.png`,fullPage:true});
          const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
          results.push({path,width,violations:scan.violations});
          assert.equal(scan.violations.length,0,JSON.stringify(scan.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
        }
      }
    }
    await page.goto(base+'/resume/');
    const pdf = await page.locator('.resume-preview').getAttribute('data');
    assert.equal(await page.getByRole('link',{name:'Download resume (PDF)'}).getAttribute('href'),pdf);
    assert.equal(await page.getByRole('link',{name:'Open PDF in a new tab'}).getAttribute('href'),pdf);
    if (await page.evaluate(() => navigator.pdfViewerEnabled === false)) {
      assert.equal(await page.locator('[data-pdf-viewer]').isVisible(),false);
    }
    await page.setViewportSize({width:390,height:844});
    await page.goto(base);
    const menu=page.getByRole('button',{name:'Menu',exact:true});
    await menu.focus(); await page.keyboard.press('Enter');
    assert.equal(await menu.getAttribute('aria-expanded'),'true');
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'),'false');
    await page.keyboard.press('Enter');
    await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Projects',exact:true}).focus();
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'),'false');
    assert.equal(await menu.evaluate(el=>el===document.activeElement),true);
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
    const fallback=await nojs.newPage();
    await fallback.goto(`${base}/projects/`);
    assert.ok(await fallback.locator('[data-item]:visible').count()>=1);
    assert.equal(await fallback.getByRole('navigation',{name:'Main navigation'}).isVisible(),true);
    assert.ok(await fallback.locator('.project-card a.text-link').count()>=1);
    await fallback.locator('.team-referral a[href$="#basketball"]').click();
    await fallback.waitForURL(base+'/experience/#basketball');
    await fallback.goto(base+'/projects/pitch-tunneling/');
    assert.equal(await fallback.locator('.report-visual [data-view]:visible').count(),2);
    assert.equal(await fallback.locator('.report-visual button:visible').count(),0);
    assert.equal(await fallback.locator('.scenarios figure:visible').count(),2);
    assert.equal(errors.length,0,errors.join('\n'));
    fs.writeFileSync('test-artifacts/accessibility.json',JSON.stringify(results,null,2));
    console.log(`Passed: search, combined/shared filters, sorting, empty state, clipboard, ${researchPosts.includes('<item>') ? 'research search,' : 'research hidden while empty,'} featured status, keyboard menu, reduced motion, no-JS fallback, ${paths.length * 6} responsive page checks, ${results.length} axe WCAG scans, and no page/asset errors.`);
  } catch (error) {
    fs.mkdirSync('test-artifacts', {recursive:true});
    if (page) {
      fs.writeFileSync('test-artifacts/failure.html', await page.content());
      await page.screenshot({path:'test-artifacts/failure.png',fullPage:true});
    }
    throw error;
  } finally { if(browser) await browser.close(); server.kill(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
