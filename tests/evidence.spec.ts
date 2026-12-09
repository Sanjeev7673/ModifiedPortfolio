import {test,expect} from '@playwright/test';
test.use({screenshot:'off',trace:'off',video:'off'});
test('project evidence filters and concept labels',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const section=page.locator('#project-evidence');await expect(section).toBeAttached();
 await expect(section.getByRole('heading',{name:/Ideas, implementation/})).toBeVisible();
 await section.getByRole('button',{name:'Concepts',exact:true}).click();
 await expect(section.getByRole('heading',{name:'LOCALZ'})).toBeVisible();
 await expect(section.getByRole('heading',{name:'SPORTIQ'})).toHaveCount(0);
 await section.getByRole('button',{name:'All',exact:true}).click();
 await expect(section.getByRole('heading',{name:'SPORTIQ'})).toBeVisible();
});
test('cloud delivery and career evidence are discoverable',async({page})=>{
 await page.goto('/');await expect(page.locator('#cloud-delivery')).toBeAttached();
 await expect(page.locator('#cloud-delivery').getByText('Automated checks')).toBeVisible();
 await expect(page.locator('#career-evidence').getByText('DevOps Intern')).toBeVisible();
 await expect(page.locator('#career-evidence').getByText('Databricks AI Agent Fundamentals')).toBeVisible();
});
test('print-ready resume is reachable from explorer',async({page})=>{
 await page.goto('/');await page.evaluate(()=>window.dispatchEvent(new CustomEvent('portfolio-tool',{detail:'Resume'})));
 const popupPromise=page.waitForEvent('popup');await page.getByRole('button',{name:/Save as PDF/}).click();
 const popup=await popupPromise;await expect(popup).toHaveURL(/resume\.html$/);
 await expect(popup.getByRole('heading',{name:'SANJEEV KESAVAN'})).toBeVisible();
});