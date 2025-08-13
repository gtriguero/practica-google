import { Locator, Page } from "@playwright/test";

export class DuckDuckGo  {
  readonly page: Page; 
  readonly searchBox: Locator;
  readonly searchButton: Locator; 
  readonly wikipediaFirstLink: Locator;
  readonly searchTextInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = this.page.locator('.searchbox_input__rnFzM');
    this.searchButton = this.page.locator('[class="iconButton_button__A_Uiu searchbox_searchButton__LxebD"]');
    this.wikipediaFirstLink = this.page.locator('a:has-text("Wikipedia")').nth(0);
    this.searchTextInput = this.page.locator('.searchbox_input__rnFzM');
  }

  async searchInput(text: string) {
    return this.page.locator(`p:has-text("${text}")`)
  } 
}