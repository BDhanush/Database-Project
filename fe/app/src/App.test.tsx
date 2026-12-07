import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// stripe.ts is gitignored, so stub it along with the network call to Stripe
vi.mock('./stripe', () => ({ publishable_key: 'pk_test_stub' }));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: () => Promise.resolve(null) }));

test('redirects unauthenticated users to the login page', async () => {
  render(<App />);
  expect(await screen.findByRole('heading', { name: /login/i })).toBeInTheDocument();
});
