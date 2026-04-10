// Single Stripe instance reused across the app.
// Never import this file on the client - it uses the secret key.

import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-03-25.dahlia",
});
