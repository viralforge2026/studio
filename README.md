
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

### 1. Build Local
Pour générer les fichiers statiques de votre application :
`npm run build`
Les fichiers seront générés dans le dossier `out`.

### 2. Déploiement des Règles de Sécurité (CLI)
Les règles Firestore définissent qui peut accéder à vos données.
1. Connectez-vous : `npx firebase login`
2. Déployez les règles : `npx firebase deploy --only firestore`

### 3. Déploiement de l'Application (Hébergement Statique)
Si vous utilisez `output: 'export'`, déployez vers Firebase Hosting Classique :
1. Initialisez : `npx firebase init hosting` (choisissez le dossier `out`)
2. Déployez : `npx firebase deploy --only hosting`

**Note sur l'IA** : L'export statique désactive les fonctions serveur (Server Actions). Pour que l'IA (Genkit) fonctionne en production, utilisez **Firebase App Hosting** sans l'option `output: 'export'`.

---

## 🛠 Configuration Technique
- **Node.js** : Version 20.x ou supérieure.
- **Framework** : Next.js 15.
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Project ID** : `studio-281106854-daf96`
