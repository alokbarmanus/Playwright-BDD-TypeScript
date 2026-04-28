import { Page } from '@playwright/test';
import appProps from '../utils/application.properties';

export class DashboardPage {
  private page: Page;
  header = 'h6:has-text("Dashboard")';
  adminLinkInLeftPanel = 'getByRole(AriaRole.LINK, new Page.GetByRoleOptions().setName("Admin"))';

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    const dashboardUrl = appProps.baseUrl.endsWith('/dashboard/index')
      ? appProps.baseUrl
      : appProps.baseUrl.replace(/\/$/, '') + '/dashboard/index';
    await this.page.goto(dashboardUrl);
  }

  async isHeaderVisible(): Promise<boolean> {
    await this.page.waitForSelector(this.header);
    return this.page.isVisible(this.header);
  }

  async isQuickLaunchPanelVisible(): Promise<boolean> {
    await this.page.waitForTimeout(5000);
    await this.page.waitForSelector(this.adminLinkInLeftPanel);
    return this.page.isVisible(this.adminLinkInLeftPanel);
  }
}
