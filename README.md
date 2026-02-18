
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## Configuration Technique
- **Node.js** : Version 20.x ou supérieure requise.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Hosting** : Firebase App Hosting (recommandé).
- **Project ID** : `studio-281106854-daf96`

## Déploiement

### 1. Déploiement de l'Application (App Hosting)
Pour que votre application Next.js soit accessible, utilisez **Firebase App Hosting** :
1. Allez dans la [Console Firebase](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Connectez votre dépôt GitHub.
3. Firebase déploiera automatiquement votre application à chaque "push" sur votre branche principale.

### 2. Déploiement des Règles de Sécurité (CLI)
Pour mettre à jour les règles Firestore ou les index :
- Utilisez la commande : `npx firebase deploy --only firestore`
- Ou pour tout déployer (si configuré) : `npx firebase deploy`

## Configuration TikTok Developer
Utilisez ces URLs dans votre console développeur TikTok :

- **Redirect URL** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service URL** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy URL** : `https://studio-281106854-daf96.web.app/privacy`
- **Web/Desktop URL** : `https://studio-281106854-daf96.web.app/`

## Plateforme & Compatibilité
ViralForge est une **Web App Responsive (PWA)** optimisée pour Mobile et Desktop.
