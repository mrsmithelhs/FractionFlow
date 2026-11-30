import {createServer} from 'vite';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
const server=await createServer({configFile:false,root:process.cwd(),server:{host:'127.0.0.1',port:5283,strictPort:true},logLevel:'error'});
const cases=[
 {name:'visual-exact',view:'visual',width:360,scale:1,index:19,n:11,d:12},
 {name:'visual-equivalent',view:'visual',width:360,scale:2,index:19,n:22,d:24},
 {name:'linear-exact-final',view:'linear',width:360,scale:2,index:30,n:7,d:8},
 {name:'linear-equivalent-final',view:'linear',width:1280,scale:1,index:30,n:14,d:16},
];
let browser;const results=[];
try {
 await server.listen();
 browser=await chromium.launch({headless:true,executablePath:process.env.PLAN113_CHROME_PATH||undefined,args:['--no-proxy-server']});
 for(const c of cases){
  console.log('opening',c.name);
  const context=await browser.newContext({viewport:{width:c.width,height:800}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(12000);
  await page.goto(`http://127.0.0.1:5283/?review-plan113=1&sample=${c.index}`,{timeout:15000,waitUntil:'domcontentloaded'});
  if(c.scale===2) await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const chooser=page.locator('[data-entry-chooser]');if(await chooser.getAttribute('aria-expanded')==='false')await chooser.click();
  await page.locator('[data-entry-role="browse"][data-practice-type="like-denominator-addition"]').click();
  const episode=page.locator('.app-episode');assert.equal(await episode.getAttribute('data-current-item-id'),`plan113-like-add-${c.index}`);
  if(c.view==='linear')await page.locator('.app-view-toggle').click();
  const host=page.locator(c.view==='linear'?'.app-linear-view':'.app-visual-view');
  await host.locator('.control-btn').first().click();await host.locator('.control-choice-btn').first().click();
  const prefix=c.view==='linear'?'#linear-operate-fraction-':'#operate-fraction-';
  await host.locator(prefix+'numerator-input').fill(String(c.n));await host.locator(prefix+'denominator-input').fill(String(c.d));await host.locator('.control-submit-btn').click();
  const expected=c.n===22||c.n===14?'That names the same amount.':"That's right.";
  assert.equal(await host.locator('.active-beat-prompt').innerText(),expected);
  const label=c.index===30?'Back to start':'Next problem',button=host.getByRole('button',{name:label,exact:true});
  assert.equal(await button.evaluate(e=>e.classList.contains('control-btn')),true);
  const geometry=await button.evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {height:r.height,left:r.left,right:r.right,background:s.backgroundColor,scroll:e.scrollWidth,client:e.clientWidth,document:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth};});
  assert.ok(geometry.height>=44&&geometry.left>=-1&&geometry.right<=c.width+1&&geometry.scroll<=geometry.client&&geometry.document<=geometry.viewport,JSON.stringify(geometry));
  await page.screenshot({path:path.join(out,c.name+'.png'),fullPage:true});
  await button.click();
  if(c.index===30)assert.equal(await page.locator('.app-entry-page').isVisible(),true);else assert.equal(await episode.getAttribute('data-current-item-id'),'plan113-like-add-20');
  assert.deepEqual(errors,[]);results.push({case:c,expected,label,geometry,errors});await context.close();
 }
 await writeFile(path.join(out,'observations.json'),JSON.stringify({method:'held chooser; root CSS font-size enlargement, not browser zoom',results},null,2)+'\n');
 console.log('passed',results.length);
} finally {await browser?.close();await server.close();}
