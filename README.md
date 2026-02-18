# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## Configuration Technique
- **Node.js** : Version 20.x ou supérieure requise.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Hosting** : Firebase App Hosting (configuré).
- **Project ID** : `studio-281106854-daf96`

## Comment activer l'hébergement (Firebase Console)

Pour que votre application soit accessible sur internet, suivez ces étapes dans la [Console Firebase](https://console.firebase.google.com/) :

1. **Sélectionnez votre projet** : Cliquez sur le projet `studio-281106854-daf96`.
2. **Allez dans "Build" (Construire)** : Dans le menu de gauche, cherchez l'onglet **App Hosting** (recommandé pour Next.js) ou **Hosting**.
3. **Cliquez sur "Get Started" (Commencer)** :
   - Si vous choisissez **App Hosting** : Connectez votre compte GitHub et sélectionnez ce dépôt. Firebase s'occupera de compiler et déployer automatiquement à chaque "push".
   - Si vous choisissez **Hosting** (classique) : Suivez les instructions pour configurer l'hébergement statique.
4. **Validation des URLs** : Une fois le premier déploiement terminé, Firebase vous donnera une URL du type `https://studio-281106854-daf96.web.app`.

## Configuration TikTok Developer
Utilisez ces URLs dans votre console développeur TikTok (remplacez par votre domaine final si nécessaire) :

- **Redirect URL** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service URL** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy URL** : `https://studio-281106854-daf96.web.app/privacy`
- **Web/Desktop URL** : `https://studio-281106854-daf96.web.app/`

## Plateforme & Compatibilité
ViralForge est une **Web App Responsive (PWA)**. Elle est nativement compatible avec :
- **Navigateurs Web Desktop** (Chrome, Safari, Edge)
- **iOS** (via Safari ou "Ajouter à l'écran d'accueil")
- **Android** (via Chrome)

## Déploiement Manuel (CLI)
Si vous souhaitez déployer depuis votre terminal local :
1. `firebase login`
2. `firebase use studio-281106854-daf96`
3. `npm run build`
4. `firebase deploy --only hosting`
