import { test, expect } from '../../fixtures/pages';
import { products } from '../../data/users';

test.describe('Inventory', () => {
  test('sort by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sort by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.names();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('cart badge follows add and remove', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();
    await loggedIn.addToCart(products.backpack.name);
    await loggedIn.addToCart(products.bikeLight.name);
    await expect(loggedIn.cartBadge).toHaveText('2');
    await loggedIn.removeFromCart(products.backpack.name);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
