// Public demo accounts published on saucedemo.com's login page (not real credentials).
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
} as const;

export const invalidLogins = [
  { case: 'empty username', username: '', password: PASSWORD, error: 'Username is required' },
  { case: 'empty password', username: users.standard, password: '', error: 'Password is required' },
  { case: 'wrong password', username: users.standard, password: 'wrong', error: 'Username and password do not match' },
  { case: 'locked-out user', username: users.lockedOut, password: PASSWORD, error: 'this user has been locked out' },
];

export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
};

export const TAX_RATE = 0.08;
