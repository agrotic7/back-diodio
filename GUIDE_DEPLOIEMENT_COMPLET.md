# 🚀 Guide Complet : Déploiement Backend DioDio sur Vercel

## ✅ Ce qui a été préparé

1. ✅ **vercel.json** - Configuration Vercel
2. ✅ **api/index.ts** - Point d'entrée serverless
3. ✅ **.vercelignore** - Fichiers à ignorer
4. ✅ **Build réussi** - Le projet compile sans erreur
5. ✅ **Connexion Vercel** - Vous êtes connecté

## 🎯 Prochaines Étapes

### Étape 1 : Configurer les Variables d'Environnement

Avant de déployer, vous DEVEZ configurer ces variables sur Vercel :

#### Option A : Via Dashboard Vercel (Recommandé)

1. Allez sur https://vercel.com/dashboard
2. Créez un nouveau projet ou sélectionnez celui créé
3. Allez dans **Settings** → **Environment Variables**
4. Ajoutez :

| Variable       | Valeur                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL` | `postgresql://neondb_owner:...@ep-...neon.tech/neondb?sslmode=require` |
| `JWT_SECRET`   | `VotreClé2024SecureJWT!@#$` (changez-la !)                             |
| `FRONTEND_URL` | `https://your-frontend.vercel.app`                                     |
| `NODE_ENV`     | `production`                                                           |

#### Option B : Via CLI (après création du projet)

```bash
vercel env add DATABASE_URL production
vercel env add JWT_SECRET production
vercel env add FRONTEND_URL production
vercel env add NODE_ENV production
```

### Étape 2 : Déployer

```bash
# Depuis D:\Project web\DioDio\back_dio-dio
vercel
```

Répondez :

- **Set up and deploy?** → `Y`
- **Nom du projet** → `diodio-backend`
- **Directory** → `.` (Enter)

### Étape 3 : Déploiement Production

Après le déploiement de test, déployez en production :

```bash
vercel --prod
```

## 🔗 URL de Votre API

Après déploiement, vous obtiendrez une URL comme :

```
https://diodio-backend.vercel.app
```

Votre API sera accessible à :

```
https://diodio-backend.vercel.app/api
```

## 🔧 Mettre à Jour le Frontend

### 1. Dans `DioDioGlowSkin/src/environments/environment.prod.ts` :

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://diodio-backend.vercel.app/api',
};
```

### 2. Dans `DioDioGlowSkin/src/environments/environment.ts` :

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://diodio-backend.vercel.app/api', // Ou gardez localhost pour le dev
};
```

## ⚠️ Points Importants

### 1. Base de Données Neon

✅ Déjà configurée

- Assurez-vous que votre DATABASE_URL contient `?sslmode=require`
- Vérifiez que la base est accessible depuis Vercel

### 2. Uploads de Fichiers

⚠️ **IMPORTANT** : Vercel est serverless, les uploads ne persistent pas !

**Solutions pour la production :**

#### Option A : Cloudinary (Recommandé)

```bash
npm install cloudinary multer-storage-cloudinary
```

#### Option B : AWS S3

```bash
npm install aws-sdk multer-s3
```

#### Option C : Supabase Storage

```bash
npm install @supabase/supabase-js
```

### 3. Cold Start

- Première requête peut prendre 2-5 secondes
- Normal pour les fonctions serverless
- Les requêtes suivantes seront rapides

## 📋 Checklist Avant Déploiement

- [ ] DATABASE_URL configurée sur Vercel
- [ ] JWT_SECRET configurée sur Vercel
- [ ] FRONTEND_URL configurée sur Vercel
- [ ] Build réussi localement (`npm run build`)
- [ ] Connexion à la base de données testée
- [ ] Variables d'environnement vérifiées

## 🐛 Dépannage

### Erreur : "Cannot find module"

```bash
npm install
npm run build
vercel --prod
```

### Erreur : "Database connection failed"

- Vérifiez DATABASE_URL sur Vercel
- Assurez-vous que `?sslmode=require` est présent
- Testez la connexion depuis Neon dashboard

### Erreur CORS

- Ajoutez votre URL frontend dans FRONTEND_URL
- Vérifiez que `enableCors()` est actif dans main.ts

### Routes 404

- Vérifiez que vercel.json est bien à la racine
- Assurez-vous que le build a réussi

## 📊 Commandes Utiles

```bash
# Voir les logs en temps réel
vercel logs

# Voir les déploiements
vercel ls

# Supprimer un déploiement
vercel rm [deployment-url]

# Redéployer
vercel --prod

# Voir les variables d'env
vercel env ls
```

## 🎉 Après le Déploiement

1. **Testez votre API** :

   ```
   https://your-backend.vercel.app/api
   https://your-backend.vercel.app/api/products
   https://your-backend.vercel.app/api/categories
   ```

2. **Déployez le Frontend** :

   ```bash
   cd ../DioDioGlowSkin
   npm run build
   vercel --prod
   ```

3. **Configurez le domaine personnalisé** (optionnel)
   - Sur Vercel Dashboard → Domains
   - Ajoutez votre domaine custom

## 💡 Conseils Pro

1. **Utilisez Git** pour les déploiements automatiques
2. **Activez les Preview Deployments** pour chaque branche
3. **Configurez des Alerts** pour surveiller l'uptime
4. **Utilisez Vercel Analytics** pour monitorer les performances

---

## 🚀 Commande Rapide pour Déployer

```bash
# Build + Deploy en une fois
npm run build && vercel --prod
```

---

**Besoin d'aide ?**

- Documentation Vercel : https://vercel.com/docs
- Support NestJS : https://docs.nestjs.com
