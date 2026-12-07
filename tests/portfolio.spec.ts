import { test, expect } from '@playwright/test';
for (const width of [375, 768, 1440]) {
  test('layout and navigation at '+width, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto('/');
    await expect(page.locator('#home')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme','paper');
    await expect(page.locator('#contact')).toBeAttached();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
    for(const id of ['about','expertise','projects','experience','recognition','contact']) {
      await expect(page.locator('#'+id)).toBeAttached();
    }
    await page.getByRole('button',{name:'MENU',exact:true}).click();
    await page.locator('#site-menu').getByRole('link',{name:/Projects/}).click();
    await expect(page).toHaveURL(/#projects$/);
  });
}
test('reduced motion and theme toggle',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.getByRole('switch',{name:'Toggle dark theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','night');
  await page.getByRole('switch',{name:'Toggle dark theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','paper');
});

test('JARVIS answers without WebGPU',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'gpu',{configurable:true,value:undefined}));
 await page.goto('/');
 await page.getByRole('button',{name:'Activate JARVIS'}).click();
 await page.getByRole('button',{name:'Enable free local AI (model download)'}).click();
 await page.getByRole('textbox',{name:'Type a JARVIS command'}).fill('What are his skills?');
 await page.getByRole('button',{name:'Send command'}).click();
 await expect(page.getByText('Local AI unavailable. Showing portfolio information instead.')).toBeVisible();
 await expect(page.getByText('Instant portfolio guide')).toBeVisible();
});

for(const width of [320,375,390,412,430,767]){
 test('mobile timeline geometry '+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('#experience .timeline-row').first()).toBeAttached();
  for(const row of await page.locator('#experience .timeline-row').all()){
   const year=await row.locator('.timeline-year').boundingBox();
   const body=await row.locator('.timeline-body').boundingBox();
   expect(year).not.toBeNull();expect(body).not.toBeNull();
   expect(year!.y+year!.height).toBeLessThanOrEqual(body!.y+1);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 });
}

for(const [width,height] of [[390,844],[844,390],[768,1024],[1024,768]]){
 test.describe('touch layout '+width+'x'+height,()=>{
  test.use({viewport:{width,height},hasTouch:true});
  test('section geometry and mobile menu',async({page},info)=>{
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.goto('/');
   for(const id of ['home','about','expertise','projects','experience','recognition','contact']){
    const section=page.locator('#'+id);
    await expect(section).toBeAttached();
    await section.scrollIntoViewIfNeeded();
    const b=await section.boundingBox();
    expect(b).not.toBeNull();
    expect(b!.width).toBeLessThanOrEqual(width+2);
    await info.attach(id,{body:await page.screenshot(),contentType:'image/png'});
   }
   await page.getByRole('button',{name:'MENU',exact:true}).tap();
   await expect(page.locator('#site-menu')).toBeVisible();
   await page.locator('#site-menu').getByRole('link',{name:/Projects/}).tap();
   await expect(page).toHaveURL(/#projects$/);
  });
 });
}
