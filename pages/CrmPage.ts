import { expect, type Locator, type Page } from '@playwright/test';

export interface LeadDetails {
  companyName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export class CrmPage {
  readonly page: Page;
  readonly crmLink: Locator;
  readonly createLeadLink: Locator;
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly createLeadButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.crmLink = page.getByRole('link', { name: 'CRM/SFA', exact: true });
    this.createLeadLink = page.getByRole('link', { name: 'Create Lead', exact: true });
    this.companyName = page.locator('#createLeadForm_companyName');
    this.firstName = page.locator('#createLeadForm_firstName');
    this.lastName = page.locator('#createLeadForm_lastName');
    this.email = page.locator('#createLeadForm_primaryEmail');
    this.phone = page.locator('#createLeadForm_primaryPhoneNumber');
    this.createLeadButton = page.getByRole('button', { name: 'Create Lead', exact: true });
  }

  async openCrm(): Promise<void> {
    await this.crmLink.click();
  }

  async openCreateLeadForm(): Promise<void> {
    await this.createLeadLink.click();
    await expect(this.page).toHaveURL(/createLeadForm/);
  }

  async createLead(details: LeadDetails): Promise<void> {
    await this.companyName.fill(details.companyName);
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.email.fill(details.email);
    await this.phone.fill(details.phone);
    await this.createLeadButton.click();
  }

  async expectLeadCreated(details: LeadDetails): Promise<void> {
    await expect(this.page).not.toHaveURL(/createLeadForm/);
    await expect(this.page.locator('body')).toContainText(details.companyName);
    await expect(this.page.locator('body')).toContainText(details.firstName);
    await expect(this.page.locator('body')).toContainText(details.lastName);
  }
}
