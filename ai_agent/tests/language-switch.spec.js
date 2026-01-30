import { test, expect } from '@playwright/test';

test.use({
  launchOptions: {
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
});

test('clicking "en" loads the English page', async ({ page }) => {
  await page.goto('http://192.168.1.243:8341/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'ai_agent/screenshots/before-en-click.png', fullPage: true });

  const enLink = page.locator('a[href*="/en"]').first();
  await expect(enLink).toHaveCount(1);
  await enLink.click();

  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'ai_agent/screenshots/after-en-click.png', fullPage: true });

  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', /en/i);
});
