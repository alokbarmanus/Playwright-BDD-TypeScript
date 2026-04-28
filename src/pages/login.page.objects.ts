import { Page, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;
  usernameInput = 'input[name="username"]';
  passwordInput = 'input[name="password"]';
  submitButton = 'button[type="submit"]';
  dashboardHeader = 'h6:has-text("Dashboard")';
  InvalidCredentialsMessage = 'text=Invalid credentials';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.waitForTimeout(2000);
    await this.page.click(this.submitButton);
    await this.page.waitForTimeout(5000);
  }

  async isDashboardVisible(): Promise<void> {
    await this.page.waitForSelector(this.dashboardHeader);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async waitForSelector(selector: string): Promise<void> {
    await this.page.waitForSelector(selector);
  }

  async verifyInvalidCredentialsMessageVisible(): Promise<void> {
    await this.page.waitForSelector(this.InvalidCredentialsMessage);
  }
}
