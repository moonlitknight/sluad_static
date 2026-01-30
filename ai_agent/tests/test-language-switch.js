import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Navigating to the home page...');
    await page.goto('http://192.168.1.243:8341/', { waitUntil: 'networkidle' });

    // Take screenshot of initial page (should be Catalan default)
    await page.screenshot({ path: './ai_agent/screenshots/before-en-click.png', fullPage: true });
    console.log('✓ Screenshot of initial page saved');

    // Get the initial URL
    const initialUrl = page.url();
    console.log(`Initial URL: ${initialUrl}`);

    // Find and click the "en" language link
    console.log('Looking for "en" link...');

    // Try multiple selectors to find the EN link
    const enLink = await page.locator('a[href*="/en"]').first();

    if (await enLink.count() > 0) {
      console.log('Found "en" link, clicking...');
      await enLink.click();

      // Wait for navigation
      await page.waitForLoadState('networkidle');

      // Get the new URL
      const newUrl = page.url();
      console.log(`New URL after clicking: ${newUrl}`);

      // Take screenshot of English page
      await page.screenshot({ path: './ai_agent/screenshots/after-en-click.png', fullPage: true });
      console.log('✓ Screenshot of English page saved');

      // Verify the URL contains /en
      if (newUrl.includes('/en')) {
        console.log('✓ SUCCESS: URL contains "/en" - English page loaded');
      } else {
        console.log('✗ FAILURE: URL does not contain "/en"');
        process.exit(1);
      }

      // Additional verification: check page content for English indicators
      const pageContent = await page.content();

      // Check for language attribute
      const htmlLang = await page.getAttribute('html', 'lang');
      console.log(`HTML lang attribute: ${htmlLang}`);

      if (htmlLang && htmlLang.startsWith('en')) {
        console.log('✓ SUCCESS: HTML lang attribute is set to English');
      }

      console.log('\n=== TEST PASSED ===');
      console.log('The "en" link successfully loads the English language page');

    } else {
      console.log('✗ FAILURE: Could not find "en" link on the page');
      process.exit(1);
    }

  } catch (error) {
    console.error('Error during test:', error);
    await page.screenshot({ path: './ai_agent/screenshots/error-screenshot.png' });
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
