import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
const browser=await chromium.launch({headless:true,executablePath:process.env.PLAN100_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-proxy-server']});
const dir='reports/development/plan-100-fraction-products-and-fractions-of-sets/structured-evidence'; await mkdir(dir,{recursive:true});
try {
 for(const [width,scale] of [[360,1],[360,2],[1280,1]]) {
  const context=await browser.newContext({viewport:{width,height:width===360?740:800},hasTouch:true}); const page=await context.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:5199/FractionFlow/?review-wave=100-product'); if(scale===2) await page.addStyleTag({content:'html{font-size:200%}'});
  const whole=page.getByLabel('Whole number'),n=page.getByLabel('Top (numerator)'),d=page.getByLabel('Bottom (denominator)'); await whole.waitFor();
  if(await whole.inputValue()!=='0' || await page.locator('select').count()) throw Error('Unexpected initial layout');
  await page.screenshot({path:`${dir}/${width}-${scale}-initial.png`,fullPage:true});
  await n.fill('3'); await d.fill(''); await page.getByRole('button',{name:'Check',exact:true}).tap(); if(!/first/i.test(await page.getByRole('status').innerText())) throw Error('Partial accepted');
  await d.fill('0'); await page.getByRole('button',{name:'Check',exact:true}).tap(); if(!/check/i.test(await page.getByRole('status').innerText())) throw Error('Zero denominator accepted');
  await n.fill('3e0'); await d.fill('4'); await page.getByRole('button',{name:'Check',exact:true}).tap(); if(!/check/i.test(await page.getByRole('status').innerText()) || await n.inputValue()!=='3e0') throw Error('Exponent sanitized or accepted');
  await n.fill('1'); await page.getByRole('button',{name:'Check',exact:true}).tap(); if(!/try again/i.test(await page.getByRole('status').innerText())) throw Error('Wrong result not shown');
  await page.screenshot({path:`${dir}/${width}-${scale}-wrong.png`,fullPage:true});
  async function tabTo(locator){for(let i=0;i<20;i++){if(await locator.evaluate(e=>e===document.activeElement))return;await page.keyboard.press('Tab');}throw Error('Keyboard control unreachable');}
  await tabTo(n); await page.keyboard.press('Control+A'); await page.keyboard.type('3'); await tabTo(page.getByRole('button',{name:'Check',exact:true})); await page.keyboard.press('Enter');
  if(!/right/i.test(await page.locator('main').innerText())) throw Error('Correct retry failed');
  await page.screenshot({path:`${dir}/${width}-${scale}-success.png`,fullPage:true});
  const fit=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth})); if(fit.scroll>fit.client || errors.length) throw Error(JSON.stringify({fit,errors}));
  await page.getByRole('button',{name:'Next problem'}).tap(); if(await page.getByLabel('Whole number').inputValue()!=='0') throw Error('Next failed');
  console.log(JSON.stringify({width,scale,fit,errors,keyboard:'retry accepted',touch:'checks and Next accepted'})); await context.close();
 }
 const page=await browser.newPage(); await page.goto('http://127.0.0.1:5199/FractionFlow/?review-wave=100-product-text'); await page.getByLabel('Whole number').waitFor(); if(await page.locator('select').count() || await page.getByLabel('Whole number').inputValue()!=='0') throw Error('Historical route differs'); await page.close();
} finally {await browser.close();}
