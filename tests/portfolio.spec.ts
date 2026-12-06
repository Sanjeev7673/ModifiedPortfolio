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
