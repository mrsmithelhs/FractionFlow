import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
const out = 'reports/orchestration/review-wave-evidence';
await mkdir(out,{recursive:true});
let browser;
try {
  browser=await chromium.launch({headless:true,executablePath:process.env.PLAN101_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-proxy-server']});
  const routes=process.env.REVIEW_ROUTES?.split(',') || ['100-product','100-product-text','100-set','101-fd','101-df','102-group','102-line','103-benchmark'];
  for (const route of routes) for(const [width,scale] of [[360,1],[360,2],[1280,1]]) {
    const page=await browser.newPage({viewport:{width,height:width===360?740:800}}); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    await page.route('http://review.test/**',async request=>{
      const path=new URL(request.request().url()).pathname;
      if(path==='/') return request.fulfill({contentType:'text/html',body:'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/src/app/styles.css"><link rel="stylesheet" href="/src/styles/render.css"></head><body><div id="app"></div><script type="module" src="/src/app/main.js"></script></body></html>'});
      try { let body=await readFile(`.${path}`,'utf8'); if(path==='/src/app/main.js') body=body.replace(/import '\.\/styles\.css';/, '').replace(/import '\.\.\/styles\/render\.css';/, '').replace('import.meta.env.DEV','true'); return request.fulfill({body,contentType:path.endsWith('.css')?'text/css':'text/javascript'}); } catch { return request.fulfill({status:404,body:'missing'}); }
    });
    await page.goto(`http://review.test/?review-wave=${route}`);
    if(scale===2) await page.addStyleTag({content:'html{font-size:200%}'});
    await page.getByRole('heading',{level:1}).waitFor({state:'visible'});
    await page.getByRole('button',{name:'Check',exact:true}).waitFor({state:'visible'});
    await page.screenshot({path:`${out}/${route}-${width}-${scale}-initial.png`,fullPage:true});
    await page.getByRole('button',{name:'Help',exact:true}).click();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.screenshot({path:`${out}/${route}-${width}-${scale}-help-empty.png`,fullPage:true});
    if(route==='100-product') { await page.getByLabel('Answer form').selectOption('whole'); await page.getByLabel('Whole number').fill('1'); }
    if(route==='100-product-text') await page.getByRole('textbox').fill('1');
    if(route==='100-set') await page.getByLabel('How many counters?').fill('1');
    if(route==='101-fd') await page.getByLabel('Decimal', {exact:true}).fill('0.1');
    if(route==='101-df') {await page.getByLabel('Numerator').fill('1'); await page.getByLabel('Denominator').fill('10');}
    if(route.startsWith('102-')) await page.getByRole('textbox').fill('9');
    if(route==='103-benchmark') await page.getByLabel('Less than 1').check();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.screenshot({path:`${out}/${route}-${width}-${scale}-help-wrong.png`,fullPage:true});
    const checkColors=await page.getByRole('button',{name:'Check',exact:true}).evaluate(e=>({color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor}));
    if(route==='100-product') { await page.getByLabel('Answer form').selectOption('fraction'); await page.getByLabel('Numerator').fill('3'); await page.getByLabel('Denominator').fill('4'); }
    if(route==='100-product-text') await page.getByRole('textbox').fill('3/4');
    if(route==='100-set') await page.getByLabel('How many counters?').fill('9');
    if(route==='101-fd') await page.getByLabel('Decimal', {exact:true}).fill('0.3');
    if(route==='101-df') {await page.getByLabel('Numerator').fill('3'); await page.getByLabel('Denominator').fill('10');}
    if(route.startsWith('102-')) await page.getByRole('textbox').fill('10');
    if(route==='103-benchmark') await page.getByLabel('Greater than 1').check();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    const success=await page.locator('main').innerText(); if(!/right/i.test(success)) throw Error(`${route} no success`);
    await page.screenshot({path:`${out}/${route}-${width}-${scale}-success.png`,fullPage:true});
    const fit=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    if(fit.scroll>fit.client || errors.length) throw Error(`${route} ${scale}: ${JSON.stringify({fit,errors})}`);
    await page.getByRole('button',{name:/Next/}).click();
    if(width===360 && (route.startsWith('101-') || route.startsWith('102-') || route==='103-benchmark')) {
      await page.goto(`http://review.test/?review-wave=${route}`); if(scale===2) await page.addStyleTag({content:'html{font-size:200%}'}); await page.getByRole('heading',{level:1}).waitFor();
      async function tabTo(locator) { for(let i=0;i<20;i++) {if(await locator.evaluate(e=>e===document.activeElement)) return; await page.keyboard.press('Tab');} throw Error(`Keyboard target unreachable: ${route}`); }
      if(route==='101-fd') {const input=page.getByLabel('Decimal',{exact:true}); await tabTo(input); await page.keyboard.type('.3'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter'); if(!(await page.getByRole('status').innerText()).includes('Put a 0')) throw Error('Missing leading zero cue'); await tabTo(input); await page.keyboard.press('Control+A'); await page.keyboard.type('0.1'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter'); await tabTo(input); await page.keyboard.press('Control+A'); await page.keyboard.type('0.3');}
      else if(route==='101-df') {const n=page.getByLabel('Numerator'),d=page.getByLabel('Denominator'); await tabTo(n); await page.keyboard.type('1'); await tabTo(d); await page.keyboard.type('10'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter'); await tabTo(n); await page.keyboard.press('Control+A'); await page.keyboard.type('3');}
      else if(route.startsWith('102-')) {const input=page.getByRole('textbox'); await tabTo(input); await page.keyboard.type('9'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter'); await tabTo(input); await page.keyboard.press('Control+A'); await page.keyboard.type('10');}
      else {await tabTo(page.getByLabel('Less than 1')); await page.keyboard.press('Space'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter'); await tabTo(page.getByLabel('Less than 1')); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown');}
      await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter');
      if(!/right/i.test(await page.locator('main').innerText())) throw Error(`Keyboard retry failed: ${route}`);
      await tabTo(page.getByRole('button',{name:'Next problem'})); await page.keyboard.press('Enter');
    }
    if(route==='103-benchmark' && width===1280) {
      await page.goto('http://review.test/?review-wave=unknown');
      await page.locator('.app-entry-page').waitFor({state:'visible'});
      console.log('Unknown review key reached the ordinary entry page');
    }
    console.log(JSON.stringify({route,scale,width,fit,checkColors,progression:'Next worked'})); await page.close();
  }
} finally { await browser?.close(); }
