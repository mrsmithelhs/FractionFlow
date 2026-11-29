import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,channel:'chrome'});
for(const [width,height,scale] of [[1280,800,1],[360,740,1],[360,740,2]]) for(const dir of ['fd','df']) {
 const page=await browser.newPage({viewport:{width,height}}); await page.goto(`http://127.0.0.1:5199/?review-wave=101-${dir}`); if(scale===2) await page.addStyleTag({content:'html { font-size: 200% !important; }'});
 const answers=dir==='fd'?['0.3','0.23','0.06','0.5','0.50']:[['3','10'],['23','100'],['3','50'],['1','2'],['50','100']];
 for(let i=0;i<5;i++){
  const inputs=page.locator('input'); const h=await page.locator('h1').innerText();
  if(dir==='fd' && await page.locator('[role=img][aria-label^="Given fraction"]').count()!==1) throw Error('missing source');
  if(dir==='df' && await page.locator('[role=img]').count()!==0) throw Error('premature source');
  if(dir==='df'){const d=await inputs.nth(1).boundingBox(), c=await page.getByRole('button',{name:'Check',exact:true}).boundingBox(); if(c.y<d.y+d.height) throw Error('check placement');}
  await inputs.nth(0).fill(dir==='fd'?'0':answers[i][0]); await page.getByRole('button',{name:'Help',exact:true}).click();
  if(await inputs.nth(0).inputValue()!==(dir==='fd'?'0':answers[i][0])) throw Error('draft lost');
  if(await page.getByRole('button',{name:/Show (grid|text only)/}).count()) throw Error('toggle remains');
  if(await page.locator('[role=img][aria-label^="Example"]').count()!==1) throw Error('missing example');
  if(i===2 || i===4) await page.screenshot({path:`reports/development/plan-101-finite-decimal-conversion/revision-${dir}-${width}-${scale}-${i}.png`,fullPage:true});
  await page.getByRole('button',{name:'Close help'}).click();
  if(dir==='fd') await inputs.nth(0).fill(answers[i]); else await inputs.nth(1).fill(answers[i][1]);
  await inputs.last().press('Enter'); await page.getByText("That's right.").waitFor();
  if(await page.locator('[role=img][aria-label^="Given"]').count()!==1) throw Error('missing success grid');
  if(await page.evaluate(()=>document.activeElement?.textContent)!=='Next problem') throw Error('focus');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth); if(overflow) throw Error(`overflow ${dir} ${width} ${scale} ${h}`);
  await page.getByRole('button',{name:'Next problem'}).click();
 }
 console.log(`PASS ${dir} ${width} scale ${scale}`); await page.close();
}
await browser.close();
