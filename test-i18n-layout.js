import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://192.168.1.243:8341';
const LOCALES = ['ca', 'en', 'es', 'fr'];
const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 }
};

const PAGES = [
  { path: '/', name: 'homepage' },
  { path: '/about/', name: 'about' },
  { path: '/blog/', name: 'blog' },
  { path: '/indexlisa/', name: 'indexlisa' },
  { path: '/cg/', name: 'cg-homepage' },
  { path: '/cg/about/', name: 'cg-about' },
  { path: '/cg/blog/', name: 'cg-blog' },
  { path: '/cg/indexlisa/', name: 'cg-indexlisa' }
];

const screenshotsDir = '/shared/gitlab/screenshots';
const reportFile = '/shared/gitlab/i18n-layout-report.json';

// Create screenshots directory if it doesn't exist
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

const issues = [];

async function captureScreenshot(page, locale, pageName, viewport) {
  const filename = `${pageName}-${locale}-${viewport}.png`;
  const filepath = path.join(screenshotsDir, filename);
  await page.screenshot({ path: filepath, fullPage: true });
  return filename;
}

async function checkForLayoutIssues(page, locale, pageName, viewport) {
  const pageIssues = [];

  // Check for horizontal scrolling (viewport overflow)
  const hasHorizontalScroll = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });

  if (hasHorizontalScroll) {
    pageIssues.push({
      type: 'horizontal-scroll',
      severity: 'high',
      message: `Page has horizontal scrolling (content wider than viewport)`
    });
  }

  // Check for text overflow using getComputedStyle
  const overflowIssues = await page.evaluate(() => {
    const issues = [];
    const elements = document.querySelectorAll('*');

    elements.forEach((el) => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();

      // Check if text is truncated
      if (style.overflow === 'hidden' || style.textOverflow === 'ellipsis') {
        if (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight) {
          const text = el.textContent.substring(0, 50);
          issues.push({
            element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
            text: text,
            type: 'text-truncation'
          });
        }
      }

      // Check if element extends beyond parent
      const parent = el.parentElement;
      if (parent && rect.width > 0) {
        const parentRect = parent.getBoundingClientRect();
        if (rect.right > parentRect.right + 5 || rect.left < parentRect.left - 5) {
          issues.push({
            element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
            text: el.textContent.substring(0, 50),
            type: 'overflow-parent'
          });
        }
      }
    });

    return issues;
  });

  overflowIssues.forEach(issue => {
    pageIssues.push({
      type: issue.type,
      severity: 'medium',
      message: `${issue.element}: "${issue.text}..."`,
      element: issue.element
    });
  });

  // Check for console errors
  const logs = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      logs.push(msg.text());
    }
  });

  // Check for broken navigation (empty nav items)
  const navIssues = await page.evaluate(() => {
    const issues = [];
    const navLinks = document.querySelectorAll('nav a, header a');

    navLinks.forEach(link => {
      const text = link.textContent.trim();
      if (!text || text.length === 0) {
        issues.push({
          href: link.href,
          type: 'empty-nav-text'
        });
      }
    });

    return issues;
  });

  navIssues.forEach(issue => {
    pageIssues.push({
      type: 'empty-nav-text',
      severity: 'high',
      message: `Navigation link has no text: ${issue.href}`
    });
  });

  return pageIssues;
}

async function testPage(browser, locale, page, viewport, viewportName) {
  const context = await browser.newContext({
    viewport: viewport
  });

  const browserPage = await context.newPage();

  // Construct URL
  const localePrefix = locale === 'ca' ? '' : `/${locale}`;
  const url = `${BASE_URL}${localePrefix}${page.path}`;

  console.log(`Testing: ${url} (${viewportName})`);

  try {
    // Navigate to page
    const response = await browserPage.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

    if (!response || response.status() !== 200) {
      issues.push({
        locale,
        page: page.name,
        viewport: viewportName,
        type: 'page-load-error',
        severity: 'critical',
        message: `Page failed to load: ${response ? response.status() : 'no response'}`,
        url
      });
      await context.close();
      return;
    }

    // Wait for content to be fully loaded
    await browserPage.waitForTimeout(1000);

    // Capture screenshot
    const screenshot = await captureScreenshot(browserPage, locale, page.name, viewportName);

    // Check for layout issues
    const pageIssues = await checkForLayoutIssues(browserPage, locale, page.name, viewportName);

    // Add issues to global issues array
    pageIssues.forEach(issue => {
      issues.push({
        locale,
        page: page.name,
        viewport: viewportName,
        url,
        screenshot,
        ...issue
      });
    });

  } catch (error) {
    issues.push({
      locale,
      page: page.name,
      viewport: viewportName,
      type: 'test-error',
      severity: 'critical',
      message: `Error during test: ${error.message}`,
      url
    });
  }

  await context.close();
}

async function run() {
  console.log('Starting multilingual layout testing...\n');

  const browser = await chromium.launch({ headless: true });

  // Test each page in each locale at each viewport size
  for (const locale of LOCALES) {
    console.log(`\n=== Testing locale: ${locale.toUpperCase()} ===`);

    for (const page of PAGES) {
      for (const [viewportName, viewport] of Object.entries(VIEWPORTS)) {
        await testPage(browser, locale, page, viewport, viewportName);
      }
    }
  }

  await browser.close();

  // Save report
  const report = {
    timestamp: new Date().toISOString(),
    totalIssues: issues.length,
    issuesBySeverity: {
      critical: issues.filter(i => i.severity === 'critical').length,
      high: issues.filter(i => i.severity === 'high').length,
      medium: issues.filter(i => i.severity === 'medium').length
    },
    issuesByLocale: LOCALES.reduce((acc, locale) => {
      acc[locale] = issues.filter(i => i.locale === locale).length;
      return acc;
    }, {}),
    issues
  };

  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));

  console.log('\n=== Test Summary ===');
  console.log(`Total issues found: ${report.totalIssues}`);
  console.log(`Critical: ${report.issuesBySeverity.critical}`);
  console.log(`High: ${report.issuesBySeverity.high}`);
  console.log(`Medium: ${report.issuesBySeverity.medium}`);
  console.log('\nIssues by locale:');
  Object.entries(report.issuesByLocale).forEach(([locale, count]) => {
    console.log(`  ${locale}: ${count}`);
  });
  console.log(`\nDetailed report saved to: ${reportFile}`);
  console.log(`Screenshots saved to: ${screenshotsDir}`);
}

run().catch(console.error);
