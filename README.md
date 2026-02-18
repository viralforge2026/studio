
# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## 🚀 Liens de Production

- **URL de l'App** : `https://studio-281106854-daf96.web.app`
- **TikTok Redirect URI** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`

---

## 📦 Guide de Déploiement (Étape par Étape)

### 1. Déploiement des Règles de Sécurité (CLI)
Les règles Firestore définissent qui peut accéder à vos données. Elles doivent être déployées via votre terminal :
1. Connectez-vous : `npx firebase login`
2. Déployez les règles : `npx firebase deploy --only firestore`

### 2. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15. **Note : GitHub est GRATUIT pour cet usage.**
1. Créez un compte gratuit sur [GitHub](https://github.com) si vous n'en avez pas.
2. Envoyez votre code sur un nouveau dépôt (public ou privé, les deux sont gratuits).
3. Rendez-vous sur la [Console Firebase App Hosting](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
4. Cliquez sur **"Commencer"** et connectez votre dépôt GitHub.
5. Firebase s'occupera du reste automatiquement !

---

## 🛠 Détails Techniques
- **Framework** : Next.js 15 (App Router)
- **Base de données** : Firestore
- **IA** : Genkit (Google Gemini)
- **Project ID** : `studio-281106854-daf96`
