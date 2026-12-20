import { expect, type Locator, type Page } from '@playwright/test';

export interface AccountDetails {
  accountName: string;
  description: string;
  numberOfEmployees: string;
}

export class AccountPage {
  readonly page: Page;
  readonly accountsLink: Locator;
  readonly createAccountLink: Locator;
  readonly accountName: Locator;
  readonly description: Locator;
  readonly numberOfEmployees: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountsLink = page.getByRole('link', { name: 'Accounts', exact: true });
    this.createAccountLink = page.getByRole('link', { name: 'Create Account', exact: true });
    this.accountName = page
      .getByRole('row', { name: /Account Name Parent Account Lookup/ })
      .getByRole('textbox')
      .first();
    this.description = page
      .getByRole('row', { name: 'Description' })
      .getByRole('textbox');
    this.numberOfEmployees = page
      .getByRole('row', { name: /Industry Number Of Employees/ })
      .getByRole('textbox');
    this.createAccountButton = page.locator(
      'input[type="submit"][value="Create Account"]',
    );
  }

  async openCreateAccountForm(): Promise<void> {
    await this.accountsLink.click();
    await this.createAccountLink.click();
    await expect(this.accountName).toBeVisible();
  }

  async createAccount(details: AccountDetails): Promise<void> {
    await this.accountName.fill(details.accountName);
    await this.description.fill(details.description);
    await this.numberOfEmployees.fill(details.numberOfEmployees);
    await this.createAccountButton.click();
  }

  async expectAccountCreated(details: AccountDetails): Promise<string> {
    const body = this.page.locator('body');
    await expect(body).toContainText('Account Details');
    await expect(body).toContainText(details.accountName);
    await expect(body).toContainText(details.description);
    await expect(body).toContainText(details.numberOfEmployees);

    const pageText = await body.innerText();
    const accountNamePosition = pageText.indexOf(details.accountName);
    const accountId = pageText
      .slice(accountNamePosition + details.accountName.length)
      .match(/^\s*\((\d+)\)/)?.[1];
    if (!accountId) {
      throw new Error('The created account page did not show its generated Account ID.');
    }

    return accountId;
  }
}
