
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## 🚀 Liens de Production

- **URL de l'App** : `https://studio-281106854-daf96.web.app`
- **TikTok Redirect URI** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`

---

## 📦 Guide de Déploiement (Ce que VOUS devez faire)

### 1. Déploiement des Règles de Sécurité (Depuis votre terminal)
Les règles Firestore définissent qui peut accéder à vos données. Tapez ces commandes dans votre terminal :
1. `npx firebase login` (pour vous connecter à votre compte Google)
2. `npx firebase deploy --only firestore` (pour envoyer les règles de sécurité)

### 2. Déploiement du site Web (Console Firebase)
Comme vous utilisez Next.js 15, utilisez **App Hosting** :
1. Allez sur [la console App Hosting](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur **"Commencer"**.
3. Connectez votre compte **GitHub** et sélectionnez votre projet.
4. Firebase s'occupera de compiler et mettre en ligne votre application automatiquement à chaque fois que vous mettrez à jour votre code sur GitHub.

---

## 🛠 Détails Techniques
- **Framework** : Next.js 15 (App Router)
- **Base de données** : Firestore
- **IA** : Genkit (Google Gemini)
- **Project ID** : `studio-281106854-daf96`
