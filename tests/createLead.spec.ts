import { test } from '@playwright/test';
import { CrmPage } from '../pages/CrmPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Leaftaps CRM lead management', () => {
  test('creates and views a lead', async ({ page }) => {
    const username = process.env.LEAFTAPS_USERNAME;
    const password = process.env.LEAFTAPS_PASSWORD;

    if (!username || !password) {
      throw new Error(
        'Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD in .env before running this test.',
      );
    }

    const uniqueId = Date.now();
    const lead = {
      companyName: `Copilot Company ${uniqueId}`,
      firstName: 'Copilot',
      lastName: `Lead${uniqueId}`,
      email: `copilot${uniqueId}@example.com`,
      phone: '9876543210',
    };

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, password);
    await loginPage.expectLoginSuccess();

    const crmPage = new CrmPage(page);
    await crmPage.openCrm();
    await crmPage.openCreateLeadForm();
    await crmPage.createLead(lead);
    await crmPage.expectLeadCreated(lead);
  });
});
