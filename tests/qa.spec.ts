import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
const routes=['/','/about/','/projects/','/resume/','/contact/','/projects/thomas-idx-lab/','/projects/courthost/','/projects/freight-management/'];
const pages=[...routes,...routes.map(route=>'/id'+route)];
test('all routes are accessible and responsive in both color themes', async({page},info)=>{
  test.setTimeout(180000);
  for (const theme of ['light','dark'] as const) {
    await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});
    for (const path of pages) {
      await page.goto(path);
      await page.evaluate(()=>localStorage.removeItem('portfolio-theme'));
      await page.reload();
      await page.evaluate(()=>document.fonts.ready);
      await expect(page.locator('main')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),path).toBeTruthy();
      const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      expect.soft(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),theme+' '+path).toEqual([]);
      if (['/','/id/','/projects/','/projects/thomas-idx-lab/','/resume/','/contact/'].includes(path)){
        await mkdir('test-results/visual',{recursive:true});
        await page.screenshot({path:'test-results/visual/'+info.project.name+'-'+theme+'-'+(path==='/'?'home':path.slice(1,-1).replaceAll('/','-'))+'.png',fullPage:true,animations:'disabled'});
      }
    }
  }
});
test('metadata, alternate URLs, image decoding and indexing rules match release candidate', async({page,request})=>{
  for (const path of pages){
    await page.goto(path);
    const locale=path.startsWith('/id/')?'id':'en';
    const canonical='https://thomasfilemon.github.io'+path;
    await expect(page.locator('html')).toHaveAttribute('lang',locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content',canonical);
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content','');
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
    const other=locale==='id'?path.slice(3):'/id'+path;
    await expect(page.locator('link[hreflang="'+(locale==='en'?'id':'en')+'"]')).toHaveAttribute('href','https://thomasfilemon.github.io'+other);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(process.env.PORTFOLIO_RELEASE==='1'?0:1);
    for (const image of await page.locator('main img').all()){
      await image.scrollIntoViewIfNeeded();
      await expect.poll(()=>image.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBeTruthy();
    }
  }
  const robots=await request.get('/robots.txt');
  expect(await robots.text()).toContain(process.env.PORTFOLIO_RELEASE==='1'?'Allow: /':'Disallow: /');
  const pdf=await request.get('/resume/thomas-filemon.pdf');
  expect(pdf.ok()).toBeTruthy();
  expect((await pdf.body()).subarray(0,5).toString()).toBe('%PDF-');
  await page.goto('/404.html');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Page not found');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);
});
test('keyboard skip link and system preference',async({page})=>{
  await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  expect(await page.locator('html').evaluate(el=>getComputedStyle(el).colorScheme)).toBe('dark');
  await page.emulateMedia({colorScheme:'light'});
  expect(await page.locator('html').evaluate(el=>getComputedStyle(el).colorScheme)).toBe('light');
});
test('unknown route returns custom 404',async({page})=>{
  const response=await page.goto('/not-a-real-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Page not found');
  await page.getByRole('link',{name:'Back to home'}).click();
  await expect(page).toHaveURL(/\/$/);
});
test('narrow layout and no third-party runtime requests',async({page})=>{
  await page.setViewportSize({width:320,height:640});
  const external:string[]=[];
  page.on('request',req=>{if(!req.url().startsWith('http://127.0.0.1:4321/')&&!req.url().startsWith('data:'))external.push(req.url())});
  for(const path of ['/', '/id/', '/contact/', '/id/contact/', '/projects/thomas-idx-lab/']){
    await page.goto(path);
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBeTruthy();
  }
  expect(external).toEqual([]);
});
