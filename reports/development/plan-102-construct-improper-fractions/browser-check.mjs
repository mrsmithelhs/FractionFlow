import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
const browser=await chromium.launch({headless:true,args:["--no-proxy-server"],executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});const results=[];
for(const [size,width,height,zoom] of [['mobile',360,740,100],['large',360,740,200],['desktop',1280,900,100]]) for(const visual of ['line','group']) for(const [suffix,answer] of [['a','10'],['c','8'],['e','8']]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true});await page.route('http://plan102.test/**',async route=>{const path=new URL(route.request().url()).pathname;const file=path==='/'?'reports/development/plan-102-construct-improper-fractions/preview.html':'.'+path;await route.fulfill({body:await readFile(file),contentType:file.endsWith('.js')?'text/javascript':'text/html'});});await page.goto(`http://plan102.test/?visual=${visual}&item=construct-improper-v1-${suffix}`);await page.evaluate(z=>document.documentElement.style.fontSize=`${z}%`,zoom);await page.locator('input').fill(answer);await page.getByRole('button',{name:'Check'}).click();await page.screenshot({path:`reports/development/plan-102-construct-improper-fractions/${size}-${visual}-${suffix}.png`,fullPage:true});results.push({size,visual,suffix,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),status:await page.locator('[role=status]').innerText(),focus:await page.evaluate(()=>document.activeElement.getAttribute('role'))});await page.close();}
console.log(JSON.stringify(results,null,2));await browser.close();


