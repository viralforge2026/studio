'use server';

import Stripe from 'stripe';
import { headers } from 'next/headers';

if (!process.env.STRIPE_SECRET_KEY) {
  console.log("Stripe disabled in free mode");
}

/**
 * Crée une session Stripe Checkout pour un plan spécifique.
 */
export async function createCheckoutSession(userId: string, planId: string, price: number) {
  const apiKey = process.env.STRIPE_SECRET_KEY;
  
  if (!apiKey) {
    throw new Error("La clé secrète Stripe (STRIPE_SECRET_KEY) n'est pas configurée dans les variables d'environnement.");
  }

  // Initialisation de Stripe uniquement au moment de l'appel pour éviter les erreurs au démarrage
  const stripe = new Stripe(apiKey, {
    apiVersion: '2025-01-27-acacia',
  });

  const host = (await headers()).get('host');
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
  const origin = `${protocol}://${host}`;

  // Mapping des prix vers des identifiants réels si nécessaire
  // Pour le prototype, on utilise des montants directs
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'eur',
          product_data: {
            name: `ViralForge - Plan ${planId}`,
            description: `Accès complet aux fonctionnalités ${planId} de ViralForge.`,
          },
          unit_amount: price * 100, // Stripe utilise les centimes
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${origin}/pricing/success?session_id={CHECKOUT_SESSION_ID}&plan=${planId}`,
    cancel_url: `${origin}/pricing`,
    metadata: {
      userId,
      planId,
    },
  });

  return { url: session.url };
}
