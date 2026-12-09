import {test,expect} from '@playwright/test';
test('Recruiter project filters and skill evidence work',async({page})=>{
 await page.goto('/');
 const section=page.locator('#cloud-devops');
 await section.scrollIntoViewIfNeeded();
 const cards=section.locator('.evidence-project-list a');
 await expect(cards).toHaveCount(6);
 await section.getByRole('button',{name:'AI',exact:true}).click();
 await expect(cards).toHaveCount(3);
 await expect(section.getByText('No project evidence linked yet')).toBeVisible();
});
test('Resume opens a print-ready PDF layout',async({page})=>{
 await page.addInitScript(()=>{(window as any).__printed=false;window.print=()=>{(window as any).__printed=true}});
 await page.goto('/');
 await expect(page.locator('#contact')).toBeAttached();
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('portfolio-tool',{detail:'Resume'})));
 await page.getByRole('button',{name:'Print / Save as PDF'}).click();
 await expect.poll(()=>page.evaluate(()=>(window as any).__printed)).toBe(true);
 await page.emulateMedia({media:'print'});
 await expect(page.locator('.resume-print')).toBeVisible();
});
