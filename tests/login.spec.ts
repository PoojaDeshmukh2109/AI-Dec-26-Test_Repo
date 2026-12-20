import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Leaftaps login', () => {
  test('logs in with environment credentials', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    if (!username || !password) {
      throw new Error(
        'Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD in .env before running this test.',
      );
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, password);
    await loginPage.expectLoginSuccess();
  });
});
