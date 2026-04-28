import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { DashboardPage } from '../../pages/dashboard.page.objects';
import { LoginPage } from '../../pages/login.page.objects';
import appProps from '../../utils/application.properties';

Given('I am logged in as Admin', async function () {
  await this.loginPage.navigate(appProps.baseUrl);
  await this.loginPage.login('Admin', 'admin123');
});

Then('I should see the dashboard', async function () {
  await this.attach('Step: I should see the dashboard');
  await this.loginPage.isDashboardVisible();
  await this.attach('Dashboard is visible');
});

When('I am on the dashboard page', async function () {
  await this.dashboardPage.goto();
});

Then('I should see the dashboard header', async function () {
  expect(await this.dashboardPage.isHeaderVisible()).toBeTruthy();
});

Then('I should see the quick launch panel', async function () {
  // Wait for the quick launch panel using the selector from dashboardPage
  await this.page.waitForSelector(this.dashboardPage.quickLaunchPanel, { timeout: 60000 });
  expect(await this.dashboardPage.isQuickLaunchPanelVisible()).toBeTruthy();
});
