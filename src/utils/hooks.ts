import { Before, After, AfterStep } from '@cucumber/cucumber';
import { BaseTest } from './BaseTest';
import { LoginPage } from '../pages/login.page.objects';
import { DashboardPage } from '../pages/dashboard.page.objects';
import fs from 'fs';
import path from 'path';

Before(function (scenario) {
  this._scenarioTags = scenario.pickle && scenario.pickle.tags ? scenario.pickle.tags : [];
});

Before(function () {
  this._stepStartTime = null;
});

Before(async function () {
  this.baseTest = new BaseTest();
  await this.baseTest.setup();
  this.browser = this.baseTest.browser;
  this.context = this.baseTest.context;
  this.page = this.baseTest.page;
});

Before(function () {
  this.loginPage = new LoginPage(this.page);
});

Before(function () {
  this.dashboardPage = new DashboardPage(this.page);
});

AfterStep(async function ({ result, pickleStep }) {
  if (!this._stepStartTime) {
    this._stepStartTime = Date.now();
  }
  const stepEndTime = Date.now();
  const durationMs = stepEndTime - this._stepStartTime;
  this._stepStartTime = stepEndTime;
  await this.attach(`Step duration: ${durationMs} ms`);

  if (result.status === 'FAILED' && this.page) {
    const screenshotPath = path.join('reports', 'screenshots', `${Date.now()}-${pickleStep.text.replace(/\s+/g, '_')}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    const img = fs.readFileSync(screenshotPath);
    await this.attach(img, 'image/png');
  }
});

After(async function () {
  if (this.baseTest) {
    await this.baseTest.teardown();
  }
});
