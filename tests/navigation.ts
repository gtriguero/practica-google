import { Page } from "@playwright/test";

export class Navigation{
    readonly page: Page
    constructor(page: Page) {
        this.page = page;
    }
   async goto() {
        await this.page.goto('https://duckduckgo.com/', { timeout: 60000 });
        await this.page.waitForLoadState('load');
    }
}