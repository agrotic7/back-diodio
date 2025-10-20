# 🔐 Variables d'Environnement pour Vercel

## À Configurer sur le Dashboard Vercel

### 1. DATABASE_URL

```
postgresql://neondb_owner:npg_qPSu5QDQfSfM@ep-empty-thunder-a290ppmr.eu-central-1.aws.neon.tech/neondb?sslmode=require
```

### 2. JWT_SECRET

```
diodio-super-secret-key-change-this-in-production-2025
```

### 3. FRONTEND_URL

```
https://your-frontend-url.vercel.app
```

_À mettre à jour après le déploiement du frontend_

### 4. NODE_ENV

```
production
```

---

## 📝 Instructions

### Via le Dashboard Vercel:

1. Allez sur https://vercel.com/dashboard
2. Sélectionnez votre projet **diodio-backend** (après le déploiement initial)
3. Allez dans **Settings** → **Environment Variables**
4. Cliquez sur **Add New**
5. Pour chaque variable ci-dessus :
   - **Key**: Nom de la variable (ex: `DATABASE_URL`)
   - **Value**: Valeur ci-dessus
   - **Environment**: Cochez `Production`, `Preview`, et `Development`
   - Cliquez **Save**

### Via CLI (Alternative):

```bash
# DATABASE_URL
vercel env add DATABASE_URL production
# Puis collez: postgresql://neondb_owner:npg_qPSu5QDQfSfM@ep-empty-thunder-a290ppmr.eu-central-1.aws.neon.tech/neondb?sslmode=require

# JWT_SECRET
vercel env add JWT_SECRET production
# Puis: diodio-super-secret-key-change-this-in-production-2025

# FRONTEND_URL
vercel env add FRONTEND_URL production
# Puis: https://your-frontend-url.vercel.app

# NODE_ENV
vercel env add NODE_ENV production
# Puis: production
```

---

## ⚠️ Important

- Ne partagez JAMAIS ces variables publiquement
- Le fichier `.env` local est déjà dans `.gitignore`
- Mettez à jour `FRONTEND_URL` après le déploiement du frontend
