'use client';

/**
 * Action Stripe neutralisée pour l'export statique.
 * L'export statique (output: 'export') ne supporte pas les Server Actions.
 */
export async function createCheckoutSession(userId: string, planId: string, price: number) {
  console.log("Stripe Checkout est désactivé en mode export statique.");
  return { url: null };
}
