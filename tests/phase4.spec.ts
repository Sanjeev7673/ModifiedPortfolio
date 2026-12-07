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
 await expect(page.locator('#projects')).toBeAttached();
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
 await expect(page.locator('#contact')).toBeAttached();
 const trigger=page.locator('.menu-trigger');
 await expect(trigger).toHaveAccessibleName('MENU');
 await trigger.focus();
 await page.keyboard.press('Enter');
 await expect(page.locator('#site-menu')).toBeVisible();
 await expect(trigger).toHaveAttribute('aria-expanded','true');
 await expect(page.locator('#site-menu')).toHaveAttribute('aria-hidden','false');
 await expect.poll(()=>page.evaluate(()=>document.body.style.overflow)).toBe('hidden');
 await expect(trigger).toBeFocused();
 await page.keyboard.press('Shift+Tab');
 await expect(page.locator('#site-menu a').last()).toBeFocused();
 await page.keyboard.press('Tab');
 await expect(page.getByRole('button',{name:'CLOSE',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(trigger).toBeFocused();
 await expect(trigger).toHaveAttribute('aria-expanded','false');
});

test('Phase 4 menu focus timing diagnostic',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 const trigger=page.locator('.menu-trigger');
 await trigger.focus();
 await page.keyboard.press('Enter');
 await expect(trigger).toHaveAttribute('aria-expanded','true');
 await expect(page.locator('#site-menu')).toHaveAttribute('aria-hidden','false');
 const snapshot=()=>page.evaluate(()=>({active:document.activeElement?.tagName,classes:document.activeElement?.className,menuInert:document.querySelector('#site-menu')?.hasAttribute('inert'),bodyOverflow:document.body.style.overflow}));
 console.log('MENU_BEFORE '+JSON.stringify(await snapshot()));
 await expect.poll(()=>page.evaluate(()=>document.body.style.overflow)).toBe('hidden');
 await page.keyboard.press('Shift+Tab');
 console.log('MENU_AFTER '+JSON.stringify(await snapshot()));
 await expect(page.locator('#site-menu a').last()).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(trigger).toBeFocused();
});
test('Phase 4 expertise overflow geometry diagnostic',async({page})=>{
 await page.setViewportSize({width:320,height:900});
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 const result=await page.evaluate(()=>{
 const root=document.documentElement;
 const nodes=Array.from(document.querySelectorAll('#expertise, #expertise *')).filter(e=>e instanceof HTMLElement).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,classes:e.className,left:r.left,right:r.right,width:r.width,client:e.clientWidth,scroll:e.scrollWidth,minWidth:s.minWidth,overflowX:s.overflowX,whiteSpace:s.whiteSpace,fontSize:s.fontSize}});
 return {client:root.clientWidth,scroll:root.scrollWidth,nodes:nodes.filter(n=>n.right>root.clientWidth+1||n.scroll>n.client+2)};
 });
 console.log('EXPERTISE_GEOMETRY '+JSON.stringify(result));
 expect(result.scroll).toBeLessThanOrEqual(result.client+1);
});
test('Phase 4 rendered external blank link protection',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 const result=await page.evaluate(()=>Array.from(document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')).map(a=>({external:a.origin!==location.origin,noopener:a.relList.contains('noopener'),noreferrer:a.relList.contains('noreferrer')})).filter(a=>a.external));
 console.log('BLANK_LINK_COUNTS '+JSON.stringify({total:result.length,unsafe:result.filter(a=>!a.noopener||!a.noreferrer).length}));
 expect(result.length).toBeGreaterThan(0);
 expect(result.filter(a=>!a.noopener||!a.noreferrer)).toEqual([]);
});

for(const width of [320,390,767]){
 test('Mobile screenshot regression '+width,async({page})=>{
  await page.setViewportSize({width,height:844});await page.goto('/');await expect(page.locator('#contact')).toBeAttached();
  await expect(page.locator('.header-local-clock')).toBeHidden();
  await page.locator('#experience').scrollIntoViewIfNeeded();
  await expect(page.locator('.compact-theme')).toBeVisible();
  const rows=await page.locator('#experience .timeline-row').evaluateAll(nodes=>nodes.map(n=>{const y=n.querySelector('.timeline-year')!.getBoundingClientRect(),b=n.querySelector('.timeline-body')!.getBoundingClientRect();return b.top-y.bottom}));
  expect(rows.length).toBeGreaterThan(0);for(const gap of rows)expect(gap).toBeGreaterThanOrEqual(0);
 });
}
