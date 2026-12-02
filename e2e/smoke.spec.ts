import { test, expect } from '@playwright/test';
test('renders wallet explorer without a wallet', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Wallet Explorer' })).toBeVisible();
  await expect(page.getByText('A read-only EVM dashboard. No transactions or custody.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Connect a wallet' })).toBeVisible();
});
test('does not expose transaction or signing actions', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /send|sign|approve|transfer/i })).toHaveCount(0);
});
