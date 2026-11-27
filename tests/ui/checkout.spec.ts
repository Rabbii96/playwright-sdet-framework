import { test, expect } from '../../fixtures/pages';
import { TAX_RATE, products } from '../../data/users';

test.describe('Checkout', () => {
  test('end-to-end purchase with correct totals @smoke', async ({ loggedIn, cartPage, checkoutPage }) => {
    const picked = [products.backpack, products.boltTShirt];
    for (const p of picked) await loggedIn.addToCart(p.name);

    await loggedIn.openCart();
    await cartPage.expectItems(picked.map((p) => p.name));
    await cartPage.checkout();
    await checkoutPage.fillCustomer('Fazle', 'Rabbi', '1214');

    // Business rule checks, not just "page loaded": subtotal, tax and total must add up
    const expectedSubtotal = picked.reduce((sum, p) => sum + p.price, 0);
    const subtotal = await checkoutPage.amount(checkoutPage.itemTotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(tax).toBeCloseTo(Math.round(expectedSubtotal * TAX_RATE * 100) / 100, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('customer information is required', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(products.bikeLight.name);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
