
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## 🚀 URLs de Référence (Production)

Utilisez ces URLs pour vos configurations externes (Stripe, TikTok, etc.) :

- **URL de l'App** : `https://studio-281106854-daf96.web.app`
- **TikTok Redirect URI** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy** : `https://studio-281106854-daf96.web.app/privacy`

---

## 🛠 Configuration Technique
- **Node.js** : Version 20.x ou supérieure.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Paiements** : Stripe Integration (via Server Actions).
- **Project ID** : `studio-281106854-daf96`

---

## 📦 Guide de Déploiement

### 1. Déploiement des Règles de Sécurité (CLI)
Les règles Firestore définissent qui peut accéder à vos données. Elles doivent être déployées via les outils Firebase :
1. Installez les outils : `npm install -g firebase-tools`
2. Connectez-vous : `npx firebase login`
3. Sélectionnez votre projet : `npx firebase use studio-281106854-daf96`
4. Déployez les règles : `npx firebase deploy --only firestore`

### 2. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15 car elle gère le SSR :
1. Rendez-vous sur la [Console Firebase](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur **"Commencer"**.
3. Connectez votre dépôt GitHub où se trouve le code de l'application.
4. Sélectionnez la branche principale (ex: `main`).
5. Firebase configurera un pipeline CI/CD : chaque "push" sur GitHub déclenchera un déploiement.

### 3. Configuration des Secrets (Paiements Stripe)
Pour que les paiements fonctionnent en production, vous devez ajouter vos clés Stripe comme "Secrets" :
1. Dans la console Firebase, allez dans **App Hosting** > **Paramètres du backend** > **Secrets**.
2. Ajoutez un secret nommé `STRIPE_SECRET_KEY` avec votre clé API Stripe.
3. Redémarrez le déploiement pour que les modifications soient prises en compte.

---

## 🔑 Variables d'Environnement
Assurez-vous que ces variables sont configurées dans votre environnement local ou via les secrets App Hosting :
- `STRIPE_SECRET_KEY` : Votre clé secrète Stripe (indispensable pour les paiements).
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` : Votre clé publique Stripe.
- `NEXT_PUBLIC_APP_URL` : `https://studio-281106854-daf96.web.app`
