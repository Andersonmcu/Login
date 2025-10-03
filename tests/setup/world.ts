import { setWorldConstructor, World } from '@cucumber/cucumber';
import { Page, chromium, Browser, BrowserContext } from '@playwright/test';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  //Guarda email
  email?: string;

  //Setup antes de cada escenario para inicializar Playwright
  async init() {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  //Cleanup después de cada escenario
  async cleanup() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
