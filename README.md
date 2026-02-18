
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## 🚀 URLs de Référence (Production)

Utilisez ces URLs pour vos configurations externes :

- **URL de l'App** : `https://studio-281106854-daf96.web.app`
- **TikTok Redirect URI** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy** : `https://studio-281106854-daf96.web.app/privacy`

---

## 📦 Guide de Déploiement

### 1. Déploiement des Règles de Sécurité (CLI)
Les règles Firestore définissent qui peut accéder à vos données.
1. Connectez-vous : `npx firebase login`
2. Déployez les règles : `npx firebase deploy --only firestore`

### 2. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15 car elle gère le SSR :
1. Rendez-vous sur la [Console Firebase](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur **"Commencer"**.
3. Connectez votre dépôt GitHub.
4. Sélectionnez la branche principale (ex: `main`).
5. Firebase configurera un pipeline CI/CD automatique.

---

## 🛠 Configuration Technique
- **Node.js** : Version 20.x ou supérieure.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Project ID** : `studio-281106854-daf96`
