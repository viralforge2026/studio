# ViralForge – TikTok AI Studio

Bienvenue dans ViralForge, votre studio de création assisté par IA pour TikTok.

## Configuration Technique
- **Node.js** : Version 20.x ou supérieure requise.
- **Framework** : Next.js 15 (App Router).
- **Base de données** : Firebase Firestore.
- **Authentification** : Firebase Auth.
- **Hosting** : Firebase App Hosting (configuré).
- **Project ID** : `studio-281106854-daf96`

## Configuration TikTok Developer
Utilisez ces URLs dans votre console développeur TikTok pour valider votre application (basées sur votre projet Firebase `studio-281106854-daf96`) :

- **Redirect URL** : `https://studio-281106854-daf96.web.app/api/auth/tiktok/callback`
- **Terms of Service URL** : `https://studio-281106854-daf96.web.app/terms`
- **Privacy Policy URL** : `https://studio-281106854-daf96.web.app/privacy`
- **Web/Desktop URL** : `https://studio-281106854-daf96.web.app/`

## Plateforme & Compatibilité
ViralForge est une **Web App Responsive (PWA)**. Elle est nativement compatible avec :
- **Navigateurs Web Desktop** (Chrome, Safari, Edge)
- **iOS** (via Safari ou "Ajouter à l'écran d'accueil")
- **Android** (via Chrome)

L'interface s'adapte automatiquement pour offrir une expérience optimale sans installation requise via l'App Store ou le Play Store.

## Déploiement
L'application est configurée pour **Firebase App Hosting**. Pour déployer manuellement :
1. Assurez-vous d'être connecté : `firebase login`
2. Sélectionnez le projet : `firebase use studio-281106854-daf96`
3. Lancez le build : `npm run build`
4. Déployez : `firebase deploy --only hosting`
