import { loadStripe } from '@stripe/stripe-js';

let stripePromise;
const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe('pk_test_51MJMyZEod1kaz3pp9ywhS0xjD1jZAFkXu5yQU1CCCxQHBlpoKjlWJKLaBWv298HpOnQp6f2tTWapWAoyoSbc0lFT002bYK9D31');
  }
  return stripePromise;
};

export default getStripe;