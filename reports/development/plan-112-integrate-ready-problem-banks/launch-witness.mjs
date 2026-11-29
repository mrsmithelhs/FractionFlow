import {createServer} from 'vite';
import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const ids=['unlike-denominator-subtraction','mixed-number-addition-with-regrouping','mixed-number-subtraction-without-decomposition','mixed-number-subtraction-with-decomposition','plan104-product','plan104-set','plan104-decimal-forward','plan104-decimal-reverse','plan104-improper','plan104-benchmark'];
const server=await createServer({configFile:false,root:process.cwd(),server:{host:'127.0.0.1',port:0},logLevel:'error'});let browser;const observations=[];
try {await server.listen();const port=server.httpServer.address().port;browser=await chromium.launch({headless:true,channel:'chrome',args:['--no-proxy-server']});
for(const [width,height,font] of [[1280,800,16],[1093,740,16],[360,740,16],[360,740,32]]) for(const id of ids){
 const page=await browser.newPage({viewport:{width,height}});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(`http://127.0.0.1:${port}/?review-plan112=1`);if(font===32) await page.addStyleTag({content:'html{font-size:200%!important}'});
 await page.getByRole('button',{name:'Choose what to practice'}).click();await page.locator(`[data-practice-type="${id}"]`).click();await page.waitForTimeout(100);
 const x=await page.evaluate(()=>({visible:!document.querySelector('.app-episode')?.hidden,item:document.querySelector('.app-episode')?.getAttribute('data-current-item-id'),body:document.body.scrollWidth,viewport:innerWidth,text:document.querySelector('.app-episode')?.innerText.slice(0,300)}));observations.push({id,width,height,font,...x,errors});await page.close();
}
await writeFile('reports/development/plan-112-integrate-ready-problem-banks/launch-observations.json',JSON.stringify({method:'local Vite DEV candidate; clean Playwright contexts, first chooser item; CSS root enlargement',browser:browser.version(),observations},null,2));console.log(JSON.stringify(observations.filter(x=>!x.visible||!x.item||x.errors.length||x.body>x.viewport)));
}finally{await browser?.close();await server.close();}
