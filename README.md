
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

## 📦 Déploiement

### 1. Déploiement des Règles de Sécurité (CLI)
Pour mettre à jour Firestore (règles et index) :
1. Installez les outils : `npm install -g firebase-tools` (ou utilisez `npx`)
2. Connectez-vous : `npx firebase login`
3. Déployez les règles : `npx firebase deploy --only firestore`

### 2. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15 :
1. Allez dans la [Console Firebase](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur "Commencer" et connectez votre dépôt GitHub.
3. Firebase configurera un pipeline CI/CD automatique.

## 🔑 Variables d'Environnement (Secrets)
À configurer dans la console Firebase (App Hosting > Secrets) :
- `STRIPE_SECRET_KEY` : Votre clé secrète Stripe pour les paiements réels.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` : Votre clé publique Stripe.
- `NEXT_PUBLIC_APP_URL` : `https://studio-281106854-daf96.web.app`
