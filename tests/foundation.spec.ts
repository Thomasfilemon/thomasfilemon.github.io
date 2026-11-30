import { test, expect } from '@playwright/test';
test('navigation and language switching preserve page context', async ({page}) => {
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  await page.getByRole('navigation').getByRole('link',{name:'Projects'}).click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await page.getByRole('link',{name:'Bahasa Indonesia'}).click();
  await expect(page).toHaveURL(/\/id\/projects\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang','id');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Proyek');
  await page.getByRole('link',{name:'English',exact:true}).click();
  await expect(page).toHaveURL(/\/projects\/$/);
});
test('theme persists and can return to system', async ({page}) => {
  await page.goto('/');
  await page.locator('#theme-select').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.locator('#theme-select').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.locator('#theme-select').selectOption('system');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme',/.+/);
});
test('all foundational routes render without horizontal overflow', async ({page}) => {
  for (const prefix of ['', '/id']) for (const section of ['', 'about/', 'projects/', 'resume/', 'contact/']) {
    const response = await page.goto(prefix + '/' + section);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
});
test('personal branding content and contact channels are present in both languages', async ({page}) => {
  for (const prefix of ['', '/id']) {
    await page.goto(prefix+'/');
    await expect(page.getByRole('heading',{level:1})).toHaveText('Thomas Filemon.');
    await expect(page.getByRole('heading',{name:'Thomas IDX Lab'})).toBeVisible();
    await expect(page.getByRole('heading',{name:'CourtHost'})).toBeVisible();
    await page.goto(prefix+'/about/');
    await expect(page.getByText('Hacktiv8 Indonesia · Maju Bareng AI')).toBeVisible();
    await expect(page.getByText('Bank Mega Syariah')).toBeVisible();
    await page.goto(prefix+'/resume/');
    await expect(page.getByText('Thomas Filemon, S.Kom.')).toBeVisible();
    await page.goto(prefix+'/contact/');
    await expect(page.locator('main a[href="https://www.linkedin.com/in/thomas-filemon22"]')).toBeVisible();
    await expect(page.locator('main a[href="mailto:thomasfilemon22@gmail.com"]')).toBeVisible();
  }
});
test('project details, locale context and optional links',async({page})=>{
 for(const prefix of ['', '/id']){
  await page.goto(prefix+'/projects/');
  await expect(page.getByRole('heading',{name:'Freight Management System'})).toBeVisible();
  await page.locator('main a[href="'+prefix+'/projects/thomas-idx-lab/"]').click();
  await expect(page.getByRole('heading',{level:1})).toHaveText('Thomas IDX Lab');
  await expect(page.locator('main img').first()).toBeVisible();
  await page.getByRole('link',{name:prefix?'English':'Bahasa Indonesia',exact:true}).click();
  await expect(page).toHaveURL(new RegExp((prefix?'':'/id')+'/projects/thomas-idx-lab/$'));
  await page.goto(prefix+'/projects/courthost/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('CourtHost');
  await page.goto(prefix+'/projects/freight-management/');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Freight Management System');
  await expect(page.locator('main a[href^="https://github.com"]')).toHaveCount(0);
  await page.goto(prefix+'/resume/');
  await expect(page.locator('main a[href="/resume/thomas-filemon.pdf"]')).toBeVisible();
 }
});
