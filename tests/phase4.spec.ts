import {test,expect} from '@playwright/test';
test.use({screenshot:'off',trace:'off',video:'off'});
test.beforeEach(async({page})=>{
 await page.route('**/*',route=>{
 const req=route.request(),url=new URL(req.url());
 return req.resourceType()==='image'||/\.(pdf|zip)(?:$|\?)/i.test(url.pathname)||url.hostname!=='127.0.0.1'?route.abort():route.continue();
 });
 await page.emulateMedia({reducedMotion:'reduce'});
});
for(const width of [320,360,390,768,1280,1920,2560]){
 test('Phase 4 responsive geometry '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 const result=await page.evaluate(()=>{
 const root=document.documentElement;
 const overflow=Array.from(document.querySelectorAll('main *,header *')).filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>({tag:e.tagName,classes:typeof e.className==='string'?e.className:'',excess:e.scrollWidth-e.clientWidth})).slice(0,100);
 return {width:innerWidth,scrollWidth:root.scrollWidth,overflow};
 });
 console.log('PHASE4_GEOMETRY '+JSON.stringify(result));
 expect(result.scrollWidth).toBeLessThanOrEqual(width+1);
 for(const id of ['home','about','expertise','projects','experience','recognition','contact']){
 const box=await page.locator('#'+id).boundingBox();
 expect(box).not.toBeNull();
 expect(box!.width).toBeLessThanOrEqual(width+2);
 }
 });
}
for(const width of [320,390,768,1280]){
 test('Phase 4 menu anchor landing '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 await page.getByRole('button',{name:'MENU',exact:true}).click();
 await page.locator('#site-menu').getByRole('link',{name:/Projects/}).click();
 await expect(page).toHaveURL(/#projects$/);
 await expect.poll(async()=>page.evaluate(()=>{
 const section=document.querySelector('#projects')!,header=document.querySelector('.site-header')!;
 return section.getBoundingClientRect().top-header.getBoundingClientRect().bottom;
 })).toBeGreaterThanOrEqual(-2);
 const geometry=await page.evaluate(()=>({top:document.querySelector('#projects')!.getBoundingClientRect().top,headerBottom:document.querySelector('.site-header')!.getBoundingClientRect().bottom,padding:getComputedStyle(document.documentElement).scrollPaddingTop,margin:getComputedStyle(document.querySelector('#projects')!).scrollMarginTop}));
 console.log('PHASE4_ANCHOR '+JSON.stringify({width,...geometry}));
 expect(geometry.top).toBeLessThan(300);
 });
}
test('Phase 4 menu keyboard wrap and Escape restoration',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'MENU',exact:true});
 await trigger.focus();
 await page.keyboard.press('Enter');
 await expect(page.locator('#site-menu')).toBeVisible();
 await page.keyboard.press('Shift+Tab');
 await expect(page.locator('#site-menu a').last()).toBeFocused();
 await page.keyboard.press('Tab');
 await expect(page.getByRole('button',{name:'CLOSE',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(trigger).toBeFocused();
 await expect(trigger).toHaveAttribute('aria-expanded','false');
});
