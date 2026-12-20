import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { CrmPage } from '../pages/CrmPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Leaftaps CRM account management', () => {
  test('creates and views an account', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    if (!username || !password) {
      throw new Error(
        'Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD in .env before running this test.',
      );
    }

    const uniqueId = Date.now();
    const account = {
      accountName: `Copilot Account ${uniqueId}`,
      description: `Account created by Playwright test ${uniqueId}`,
      numberOfEmployees: '25',
    };

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, password);
    await loginPage.expectLoginSuccess();

    const crmPage = new CrmPage(page);
    await crmPage.openCrm();

    const accountPage = new AccountPage(page);
    await accountPage.openCreateAccountForm();
    await accountPage.createAccount(account);
    const accountId = await accountPage.expectAccountCreated(account);

    expect(accountId).toBeTruthy();
    test.info().annotations.push({
      type: 'created-account-id',
      description: accountId,
    });
  });
});
