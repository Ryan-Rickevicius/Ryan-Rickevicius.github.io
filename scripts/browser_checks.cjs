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
    // Search is available even for a single case study.
    {
      await page.locator('form[role=search]').waitFor({ state:'visible' });
      assert.equal(await visible().count(), 1, 'only publishable projects are listed');
      await page.getByText('More filters', {exact:true}).click();
      const career = page.getByRole('button', {name:'Sports Analytics', exact:true});
      await career.click();
      assert.match(page.url(), /career=Sports\+Analytics/);
      await page.reload();
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.equal(await career.getAttribute('aria-pressed'), 'true');
      await page.getByRole('button', {name:'All roles'}).click();
      assert.ok(!page.url().includes('career='));
      await page.getByText('More filters', {exact:true}).click();
      await page.getByRole('searchbox').fill('tunnel');
      assert.equal(await visible().count(), 1);
      assert.match(await visible().innerText(), /Quantifying the Tunnel/);
      await page.getByRole('searchbox').fill('no-matching-study-7392');
      await page.locator('[data-empty]').waitFor({state:'visible'});
      await page.getByRole('button', {name:'Clear filters', exact:true}).first().click();
      await page.getByText('More filters', {exact:true}).click();
      await page.getByLabel('Status', {exact:true}).selectOption('Completed');
      assert.equal(await visible().count(), 1);
      assert.match(page.url(), /status=Completed/);
      await page.reload();
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.equal(await visible().count(), 1, 'shared filters restore');
      await page.getByRole('button', {name:'Clear filters', exact:true}).first().click();
      await page.getByLabel('Sort', {exact:true}).selectOption('az');
      assert.equal(await visible().first().getAttribute('data-title'), 'Quantifying the Tunnel');
      await page.getByRole('button', {name:'Copy filtered link'}).click();
      assert.match(await page.evaluate(() => navigator.clipboard.readText()), /sort=az/);
      await page.goto(`${base}/projects/?category=Finance+%26+Commercial+Analytics`);
      await page.locator('[data-empty]').waitFor({state:'visible'});
      assert.equal(await visible().count(), 0, 'unsupported category cannot fabricate work');
      await page.locator('[data-empty]').getByRole('button', {name:'Clear filters'}).click();
      assert.equal(await visible().count(), 1);
      await page.goto(`${base}/projects/?career=Business+Analytics&method=Statistical+Modeling`);
      await page.locator('form[role=search]').waitFor({state:'visible'});
      assert.equal(await visible().count(),1);
      assert.match(await visible().innerText(), /Quantifying the Tunnel/);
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
    assert.equal(await page.locator('.project-card').count(),1,'only completed work is featured');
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
    await page.goto(base+'/projects/?q=no-matching-study-7392');
    await page.locator('[data-empty]').waitFor({state:'visible'});
    assert.ok(await page.locator('.team-referral a[href$="#basketball"]').isVisible());
    await page.goto(base);
    const feature=page.locator('.hero .button').first();
    if (await page.locator('.project-card').count()===1) {
      assert.equal(await feature.getAttribute('href'),await page.locator('.project-card h3 a').getAttribute('href'));
    }
    await page.goto(base+'/projects/pitch-tunneling/');
    assert.equal(await page.locator('.executive-summary .case-limits').count(),1);
    assert.equal(await page.locator('.project-facts dt').first().innerText(),'My role');
    assert.ok((await page.locator('#result + p').innerText()).includes('25.3%'));
    await page.goto(base);
    fs.mkdirSync('test-artifacts',{recursive:true});
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.locator('.hero-art').evaluate(img => img.naturalWidth > 0), 'responsive hero loads');
    assert.ok(await page.evaluate(() => [...document.fonts].some(face => face.family==='Inter' && face.status==='loaded')), 'local typeface loads');
    const paths=['/','/projects/','/projects/pitch-tunneling/','/about/','/experience/','/resume/','/contact/'];
    const results=[];
    for (const width of [320,390,768,1024,1440,1920]) {
      await page.setViewportSize({width,height:1000});
      for (const path of paths) {
        await page.goto(base+path);
        await page.evaluate(() => document.fonts.ready);
        const sizes=await page.evaluate(() => ({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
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
