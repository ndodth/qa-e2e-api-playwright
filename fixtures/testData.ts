export const USERS = {
  standard: {
    username: process.env.SAUCE_STANDARD_USER || 'standard_user',
    password: process.env.SAUCE_PASSWORD || 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: process.env.SAUCE_PASSWORD || 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
};

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
};

export const CUSTOMER = {
  firstName: 'Teeranat',
  lastName: 'Srikaew',
  postalCode: '10530',
};
