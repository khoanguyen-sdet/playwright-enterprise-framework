import { Page, Locator, test } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string): Promise<void> {
    await test.step(`Navigate to ${path}`, async () => {
      await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    });
  }

  protected byTestId(id: string): Locator {
    return this.page.getByTestId(id);
  }
}
