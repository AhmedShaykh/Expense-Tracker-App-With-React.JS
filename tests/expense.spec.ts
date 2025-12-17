import { test, expect } from '@playwright/test';

test.describe('Expense Tracker App', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('should load the page', async ({ page }) => {
        await expect(page).toHaveTitle(/Expense/i);
        await expect(page.locator('h2', { hasText: 'Expense Tracker' })).toBeVisible();
    });

    test('should add a transaction', async ({ page }) => {
        // Assuming the app has inputs for text, amount and an 'Add transaction' button
        // Adjust selectors based on actual app structure
        const textInput = page.getByPlaceholder('Enter text...');
        const amountInput = page.getByPlaceholder('Enter amount...');
        const addButton = page.getByText('Add transaction');

        await textInput.fill('Salary');
        await amountInput.fill('1000');
        await addButton.click();

        // Verify it appears in the list
        const transactionList = page.locator('ul.list');
        await expect(transactionList).toContainText('Salary');
        await expect(transactionList).toContainText('+1000');
    });
});
