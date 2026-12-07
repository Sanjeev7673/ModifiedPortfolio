import {test,expect} from '@playwright/test';

test.beforeEach(async ({page})=>{
 await page.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(route.request().resourceType()==='image'||/\.(pdf|zip)$/i.test(u.pathname)||!['localhost','127.0.0.1'].includes(u.hostname))return route.abort();
  return route.continue();
 });
});

test('JARVIS ignores a stale video reply after close and reopen',async({page})=>{
 await page.addInitScript(()=>{
  window.addEventListener('intro-film-command',e=>{
   e.stopImmediatePropagation();
   const reply=(e as CustomEvent).detail.reply;
   (window as any).__lateReply=reply;
  },true);
 });
 await page.goto('/');
 await page.getByRole('button',{name:'Activate JARVIS'}).click();
 const input=page.getByRole('textbox',{name:'Type a JARVIS command'});
 await input.fill('Play video');
 await page.getByRole('button',{name:'Send command'}).click();
 await expect.poll(()=>page.evaluate(()=>typeof (window as any).__lateReply)).toBe('function');
 await input.fill('Keep this draft');
 await input.evaluate(el=>el.closest('form')!.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
 await expect(input).toHaveValue('Keep this draft');
 await page.locator('.jar-panel').getByRole('button',{name:'Close JARVIS'}).click();
 await page.getByRole('button',{name:'Activate JARVIS'}).click();
 await input.fill('What are his skills?');
 await page.getByRole('button',{name:'Send command'}).click();
 await expect(page.getByText('Instant portfolio guide')).toBeVisible();
 await page.evaluate(()=>(window as any).__lateReply(true));
 await expect(page.getByText('The personal film is playing.',{exact:true})).toHaveCount(0);
 await expect(page.getByText('The video is not ready or did not confirm the command. Please use its controls.',{exact:true})).toHaveCount(0);
});

test('JARVIS cancels speech on close',async({page})=>{
 await page.addInitScript(()=>{
  (window as any).__speech={cancel:0,speak:0};
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
   cancel:()=>{(window as any).__speech.cancel++},speak:(u:unknown)=>{(window as any).__speech.speak++;(window as any).__utterance=u},resume:()=>{},getVoices:()=>[]
  }});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(public text:string){}}});
 });
 await page.goto('/');
 await page.getByRole('button',{name:'Activate JARVIS'}).click();
 await page.getByRole('button',{name:'Enable spoken replies'}).click();
 await expect.poll(()=>page.evaluate(()=>(window as any).__speech.speak)).toBe(1);
 const before=await page.evaluate(()=>(window as any).__speech.cancel);
 await page.locator('.jar-panel').getByRole('button',{name:'Close JARVIS'}).click();
 await expect.poll(()=>page.evaluate(()=>(window as any).__speech.cancel)).toBeGreaterThan(before);
 await page.getByRole('button',{name:'Activate JARVIS'}).click();
 await page.evaluate(()=>{const u=(window as any).__utterance;u.onstart?.();u.onerror?.()});
 await expect(page.locator('.jar-status').getByRole('status')).toHaveText('READY');
 await expect(page.getByText('Speech playback failed. Try the speaker button again.')).toHaveCount(0);
});

test('Explorer repeatedly closes audio contexts without application errors',async({page})=>{
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_|Load failed|blocked|NetworkError/i.test(m.text()))errors.push(m.text())});
 await page.addInitScript(()=>{
  const Original=window.AudioContext;
  (window as any).__contexts=[];
  if(Original)Object.defineProperty(window,'AudioContext',{configurable:true,value:class extends Original{constructor(){super();(window as any).__contexts.push(this)}}});
 });
 await page.goto('/');
 for(let i=0;i<3;i++){
  const settings=page.getByRole('button',{name:'Recruiter and accessibility settings'});
  await expect(settings).toBeEnabled();
  await settings.click();
  const dialog=page.getByRole('dialog',{name:'Portfolio explorer'});
  await expect(dialog).toBeVisible();
  await dialog.getByRole('checkbox',{name:'Interaction sounds'}).check();
  await dialog.getByRole('button',{name:'Navigate',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>(window as any).__contexts.length)).toBe(i+1);
  await dialog.getByRole('button',{name:'Close explorer'}).click();
  await expect.poll(()=>page.evaluate(()=>(window as any).__contexts.every((c:AudioContext)=>c.state==='closed'))).toBe(true);
 }
 expect(errors).toEqual([]);
});

test('Explorer navigation starts a sound and closes its context',async({page})=>{
 await page.addInitScript(()=>{
  const Original=window.AudioContext;
  (window as any).__audioEvents=[];
  Object.defineProperty(window,'AudioContext',{configurable:true,value:class extends Original{
   constructor(){super();(window as any).__audioEvents.push('create')}
   createOscillator(){const o=super.createOscillator();const start=o.start.bind(o);o.start=(when?:number)=>{(window as any).__audioEvents.push('start');start(when)};return o}
   close(){(window as any).__audioEvents.push('close');return super.close()}
  }});
 });
 await page.goto('/');
 const settings=page.getByRole('button',{name:'Recruiter and accessibility settings'});
  await expect(settings).toBeEnabled();
  await settings.click();
 const dialog=page.getByRole('dialog',{name:'Portfolio explorer'});
 await dialog.getByRole('checkbox',{name:'Interaction sounds'}).check();
 await dialog.getByRole('button',{name:'Navigate',exact:true}).click();
 await dialog.getByRole('button',{name:'Close explorer'}).click();
 await expect.poll(()=>page.evaluate(()=>(window as any).__audioEvents)).toEqual(['create','start','close']);
 const search=page.getByRole('button',{name:'Search portfolio'});
 await expect(search).toBeEnabled();
 await search.click();
 await dialog.getByRole('button',{name:'home ↗',exact:true}).click();
 await expect(dialog).not.toBeVisible();
 await expect.poll(()=>page.evaluate(()=>(window as any).__audioEvents)).toEqual(['create','start','close','create','start','close']);
});

test('Explorer accepts portfolio-tool event after app readiness',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'Recruiter and accessibility settings'});
 const dialog=page.getByRole('dialog',{name:'Portfolio explorer'});
 await trigger.click();
 await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'Close explorer'}).click();
 await expect(dialog).not.toBeVisible();
 await page.evaluate(()=>window.dispatchEvent(new CustomEvent('portfolio-tool',{detail:'Settings'})));
 await expect(dialog).toBeVisible();
});

test('Explorer opens on the first available header click',async({page})=>{
 await page.goto('/',{waitUntil:'commit'});
 await page.getByRole('button',{name:'Search portfolio'}).click();
 await expect(page.getByRole('dialog',{name:'Portfolio explorer'})).toBeVisible();
});

test('Explorer immediately reopens through real Search click',async({page})=>{
 await page.goto('/');
 const search=page.getByRole('button',{name:'Search portfolio'});
 const dialog=page.getByRole('dialog',{name:'Portfolio explorer'});
 await search.click();
 await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'Close explorer'}).click();
 await search.click();
 await expect(dialog).toBeVisible();
});

test('Explorer preserves same-tick reopen request',async({page})=>{
 await page.goto('/');
 const dialog=page.getByRole('dialog',{name:'Portfolio explorer'});
 await page.getByRole('button',{name:'Search portfolio'}).click();
 await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'Close explorer'}).evaluate(button=>{
  (button as HTMLButtonElement).click();
  window.dispatchEvent(new CustomEvent('portfolio-tool',{detail:'Navigate'}));
 });
 await expect(dialog).toBeVisible();
 await expect(dialog.getByRole('button',{name:'home ↗',exact:true})).toBeVisible();
});

test('Explorer Escape closes and restores trigger focus',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'Search portfolio'});
 const dialog=page.locator('dialog.pt-dialog');
 await trigger.click();
 await expect(dialog).toHaveJSProperty('open',true);
 await page.keyboard.press('Escape');
 await expect(dialog).toHaveJSProperty('open',false);
 await expect(trigger).toBeFocused();
});

test('Explorer Escape closes twice across repeated cycles',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'Search portfolio'});
 const dialog=page.locator('dialog.pt-dialog');
 for(let i=0;i<2;i++){
  await trigger.click();
  await expect(dialog).toHaveJSProperty('open',true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveJSProperty('open',false);
  await expect(trigger).toBeFocused();
 }
});

test('Explorer Ctrl+K opens closes and rapidly reopens',async({page})=>{
 await page.goto('/');
 const trigger=page.getByRole('button',{name:'Search portfolio'});
 const dialog=page.locator('dialog.pt-dialog');
 await trigger.focus();
 await page.keyboard.press('Control+k');
 await expect(dialog).toHaveJSProperty('open',true);
 await page.keyboard.press('Control+k');
 await page.keyboard.press('Control+k');
 await expect(dialog).toHaveJSProperty('open',true);
 await expect(dialog.getByRole('button',{name:'home ↗',exact:true})).toBeVisible();
 await page.keyboard.press('Control+k');
 await expect(dialog).toHaveJSProperty('open',false);
 await expect(trigger).toBeFocused();
});
