# 🚀 Déploiement du Backend sur Vercel

## 📋 Prérequis

- Un compte Vercel (https://vercel.com)
- Une base de données Neon PostgreSQL configurée
- Les fichiers de configuration créés (vercel.json, api/index.ts)

## 🔧 Étapes de Déploiement

### 1. Connexion à Vercel

```bash
vercel login
```

### 2. Variables d'Environnement

Sur le dashboard Vercel, configurez ces variables d'environnement :

- `DATABASE_URL` : Votre URL de connexion Neon PostgreSQL
- `JWT_SECRET` : Une clé secrète forte pour les tokens JWT
- `FRONTEND_URL` : L'URL de votre frontend déployé
- `NODE_ENV` : `production`

### 3. Déployer

```bash
# Depuis le dossier back_dio-dio
vercel
```

Suivez les instructions :

- **Set up and deploy "~/back_dio-dio"?** → Yes
- **Which scope do you want to deploy to?** → Votre compte
- **Link to existing project?** → No (première fois) ou Yes (mise à jour)
- **What's your project's name?** → dio-dio-backend (ou votre choix)
- **In which directory is your code located?** → ./ (déjà dans le bon dossier)

### 4. Déploiement en Production

```bash
vercel --prod
```

## 📝 Configuration Vercel

Le fichier `vercel.json` configure :

- Le build avec Node.js
- Les routes pour l'API
- Les variables d'environnement

## 🔗 URL de l'API

Après le déploiement, votre API sera accessible à :

```
https://your-project.vercel.app/api
```

## 🛠️ Mettre à Jour le Frontend

Dans `DioDioGlowSkin/src/environments/environment.prod.ts` :

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend.vercel.app/api',
};
```

## 📌 Points Importants

1. **Base de données** : Utilisez Neon PostgreSQL (déjà configuré)
2. **Uploads** : Les fichiers uploadés ne persisteront pas sur Vercel (serverless). Utilisez Cloudinary ou S3 pour la production
3. **Cold Start** : La première requête peut être lente (nature serverless)

## 🐛 Dépannage

### Erreur de connexion à la base de données

- Vérifiez que `DATABASE_URL` est bien configurée sur Vercel
- Assurez-vous que l'URL contient `?sslmode=require`

### Routes non trouvées

- Vérifiez que le préfixe `/api` est bien configuré

### CORS Errors

- Ajoutez l'URL de votre frontend dans `FRONTEND_URL`

## 📊 Logs

```bash
vercel logs
```

## 🔄 Redéploiement

Pour chaque modification :

```bash
npm run build
vercel --prod
```

---

✅ **Votre backend est maintenant déployé sur Vercel !**
