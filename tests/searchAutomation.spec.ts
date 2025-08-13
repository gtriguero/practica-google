import { test } from '@playwright/test';
import { DuckDuckGo } from './locators';
import { Navigation } from './navigation';

test('has title', async ({ page }) => {
  const duckDuckGo = new DuckDuckGo(page);
  const navigation = new Navigation(page);
  await navigation.goto(); 
  await duckDuckGo.searchBox.fill('automation');
  await duckDuckGo.searchButton.click();
  await duckDuckGo.wikipediaFirstLink.click();
  const paragraphWithTerm = (await duckDuckGo.searchInput('first')).nth(0);
  await paragraphWithTerm.scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'wikipedia-page.png' });
});