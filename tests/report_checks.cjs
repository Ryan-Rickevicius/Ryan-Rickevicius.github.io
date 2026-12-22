/* Build an isolated editor-shaped fixture. It never enters public/ or the project library. */
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { default: AxeBuilder } = require('@axe-core/playwright');

module.exports = async function checkReport(page, base) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'project-report-'));
  const fixtureUrl = base + '/projects/report-fixture/';
  try {
    for (const item of ['hugo.toml', 'layouts', 'content', 'assets', 'data', 'static']) {
      fs.cpSync(item, path.join(temp, item), {recursive:true});
    }
    const project = {
      title: 'Editor test', summary: 'Coverage of optional blocks', draft: false,
      params: {project_id:'report-fixture', primary_category:'Business Analytics',
        status:'Prototype', executive_summary:'Testing the brief.', evidence_note:'Testing the note.'},
      brief: {metrics: [{title:'Baseline',value:'0%',context:'Reference group'}]},
      chapters: [
        {title:'Empty section'},
        {title:'Comparison',intro:'Test **formatting**.',blocks: [
          {kind:'figure',title:'Chart image',image:'/images/pitch-location.svg',alt:'Two marked locations'},
          {kind:'table',title:'Pasted table',cells:'Heading\tValue\nA\t0\nB\t<test>'},
          {kind:'chart',title:'Estimates',series:'Adjusted',comparison:'Observed',interval:'95% CI',unit:'pp',views:[
            {title:'First view',rows:[{title:'First',estimate:0,other:1,low:-2,high:2}]},
            {title:'Second view',rows:[{title:'Second',estimate:2.5,other:0,low:1,high:5}]}
          ]},
          {kind:'chart',title:'All zero',series:'Value',views:[{title:'Only',rows:[{title:'Zero',estimate:0}]}]}
        ]}
      ]
    };
    const write = (name, data) => fs.writeFileSync(path.join(temp,'content/projects',name+'.md'),
      JSON.stringify(data,null,2)+'\n\nExtra article text.\n');
    write('report-fixture',project);
    const simple = {...project,brief:undefined,chapters:undefined,params:{...project.params,project_id:'simple-fixture'}};
    write('simple-fixture', simple);
    execFileSync('hugo',['--minify'],{cwd:temp,stdio:'inherit'});
    const html = name => fs.readFileSync(path.join(temp,'public/projects',name,'index.html'),'utf8');
    assert.ok(html('simple-fixture').includes('Extra article text.'));
    assert.ok(!html('simple-fixture').includes('report-progress'));
    const rendered = html('report-fixture');
    assert.doesNotMatch(rendered, /NaN|ZgotmplZ|\+Inf|Empty section/);
    await page.route(fixtureUrl, route=>route.fulfill({contentType:'text/html',body:rendered}));
    await page.goto(fixtureUrl);
    assert.equal(await page.locator('.report-stats dd').first().innerText(),'0%');
    assert.equal(await page.locator('.report-section').count(),1);
    assert.equal(await page.locator('.report-section .lead strong').innerText(),'formatting');
    assert.equal(await page.locator('.report-jump').count(),0);
    assert.equal(await page.locator('.report-table td').last().innerText(),'<test>');
    const chart=page.locator('.report-chart').first();
    assert.equal(await chart.locator('[data-view]:visible').count(),1);
    assert.equal(await chart.locator('.chart-row:visible strong').innerText(),'First');
    assert.equal(Number(await chart.locator('circle').first().getAttribute('cx')),90);
    await chart.getByRole('button',{name:'Second view'}).click();
    assert.equal(await chart.locator('.chart-row:visible strong').innerText(),'Second');
    assert.equal(Number(await chart.locator('circle').last().getAttribute('cx')),190);
    assert.equal(await page.locator('.report-chart').last().getByRole('button').count(),0);
    assert.ok(await page.getByText('Extra article text.').isVisible());
    for (const width of [320, 1440]) {
      await page.setViewportSize({width,height:900});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
      const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
      assert.deepEqual(scan.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[]);
      await page.screenshot({path:'test-artifacts/report-fixture-'+width+'.png',fullPage:true});
    }
    await page.emulateMedia({media:'print'});
    assert.equal(await chart.locator('[data-view]:visible').count(),2);
    assert.equal(await page.locator('[data-print]:visible').count(),0);
    await page.emulateMedia({media:'screen'});
    console.log('Passed optional CMS report blocks, zero and negative values, shared chart scale, print, two more WCAG scans and plain article fallback.');
  } finally {
    await page.unroute(fixtureUrl);
    fs.rmSync(temp,{recursive:true,force:true});
  }
};
