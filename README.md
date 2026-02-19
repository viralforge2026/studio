# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## 🛠 Prérequis Locaux (Avant de commencer)

Si vous développez sur un **Mac**, vous devez installer les outils de ligne de commande Apple. Ouvrez votre terminal et tapez :
```bash
xcode-select --install
```

Vous aurez également besoin de :
1. **Node.js** (LTS recommandé)
2. **Git** (Gratuit, pour envoyer votre code sur GitHub)
3. **Firebase Tools** : `npm install -g firebase-tools`

---

## 🚀 Guide de Déploiement (Étape par Étape)

### 1. Préparation de GitHub (GRATUIT)
1. Créez un compte sur [GitHub](https://github.com).
2. Créez un nouveau dépôt (Repository) vide nommé `viralforge`.
3. Dans votre terminal, à la racine du projet, lancez ces commandes :
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/viralforge2026/viralforge.git
git branch -M main
git push -u origin main
```
*Note : Utilisez `git remote -v` pour vérifier l'adresse de votre dépôt.*

### 2. Déploiement des Règles de Sécurité (CLI)
Les règles Firestore définissent qui peut accéder à vos données.
1. Connectez-vous : `npx firebase login`
2. Déployez les règles : `npx firebase deploy --only firestore`

### 3. Déploiement de l'Application (App Hosting)
C'est la méthode recommandée pour Next.js 15.
1. Rendez-vous sur la [Console Firebase App Hosting](https://console.firebase.google.com/project/studio-281106854-daf96/apphosting).
2. Cliquez sur **"Commencer"** et connectez votre dépôt GitHub `viralforge2026/viralforge`.
3. Firebase s'occupera du déploiement automatique à chaque modification !

---

## 🛠 Détails Techniques
- **Framework** : Next.js 15 (App Router)
- **Base de données** : Firestore
- **IA** : Genkit (Google Gemini)
- **Project ID** : `studio-281106854-daf96`
- **URL de l'App** : `https://studio-281106854-daf96.web.app`
