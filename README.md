
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## Configuration Technique
- **Node.js** : Version 20.x ou supérieure requise.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Hosting** : Firebase App Hosting (pour le SSR) ou Hosting classique.
- **Project ID** : `studio-281106854-daf96`

## Déploiement

### 1. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15 :
1. Allez dans la [Console Firebase](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur "Commencer" et connectez votre dépôt GitHub.
3. Firebase configurera un pipeline CI/CD automatique.

### 2. Déploiement des Règles de Sécurité (CLI)
Pour mettre à jour Firestore (règles et index) :
- Installez les outils : `npm install -g firebase-tools`
- Connectez-vous : `firebase login`
- Déployez : `npx firebase deploy --only firestore`

## Configuration TikTok Developer
Utilisez ces URLs dans votre console développeur TikTok :

- **Redirect URL** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service URL** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy URL** : `https://studio-281106854-daf96.web.app/privacy`
