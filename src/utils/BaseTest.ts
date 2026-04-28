import { chromium, firefox, webkit, Browser, BrowserContext, Page } from 'playwright';
import appProps from './application.properties';

export class BaseTest {
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;

  async setup(): Promise<void> {
    let browserType;
    switch ((appProps.browser || 'chromium').toLowerCase()) {
      case 'firefox':
        browserType = firefox;
        break;
      case 'webkit':
        browserType = webkit;
        break;
      case 'chromium':
      default:
        browserType = chromium;
        break;
    }
    const isCI = process.env.CI === 'true';
    this.browser = await browserType.launch({ headless: isCI });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async teardown(): Promise<void> {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}
