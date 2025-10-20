# 🚀 Guide de Démarrage Rapide - DioDio Backend

## Installation en 5 minutes

### 1️⃣ Installer les dépendances

```bash
cd back_dio-dio
npm install
```

### 2️⃣ Configurer la Base de Données

#### Option A : Neon PostgreSQL (Recommandé) ⭐

1. Créez un compte gratuit sur [neon.tech](https://neon.tech)
2. Créez un nouveau projet
3. Copiez votre **Connection String**
4. Créez un fichier `.env` :

```env
DATABASE_URL=postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:4200
```

📖 **Guide complet** : [NEON_SETUP.md](NEON_SETUP.md)

#### Option B : Docker PostgreSQL (Local)

```bash
docker-compose up -d
```

Créez un fichier `.env` :

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=diodio_db
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:4200
```

✅ PostgreSQL démarre sur le port 5432

### 3️⃣ Initialiser la base de données

```bash
npm run seed
```

✅ La base de données est créée et remplie avec des données de test (produits, catégories, témoignages)

### 4️⃣ Démarrer le serveur

```bash
npm run start:dev
```

✅ Le serveur démarre sur http://localhost:3000/api

## 🧪 Tester l'API

### Avec votre navigateur

Ouvrez : http://localhost:3000/api/products

Vous devriez voir la liste des produits en JSON.

### Autres endpoints à tester

- http://localhost:3000/api/categories
- http://localhost:3000/api/testimonials/published
- http://localhost:3000/api/products/featured

### Avec Postman ou Thunder Client

#### Récupérer tous les produits
```
GET http://localhost:3000/api/products
```

#### Créer un message de contact
```
POST http://localhost:3000/api/contacts
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Test",
  "message": "Ceci est un message de test"
}
```

## 📊 Accéder à pgAdmin (optionnel)

1. Ouvrir http://localhost:5050
2. Connexion :
   - Email: `admin@diodio.com`
   - Password: `admin`
3. Ajouter un serveur :
   - Host: `postgres`
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres`
   - Database: `diodio_db`

## 🔄 Commandes utiles

```bash
# Redémarrer PostgreSQL
docker-compose restart postgres

# Voir les logs du backend
# (le serveur affiche les logs dans le terminal)

# Réinitialiser la base de données
docker-compose down -v
docker-compose up -d
npm run seed

# Arrêter tout
docker-compose down
```

## ❓ Problèmes courants

### "Port 5432 already in use"
→ Un PostgreSQL local tourne déjà. Arrêtez-le ou changez le port dans `docker-compose.yml`

### "Cannot connect to database"
→ Vérifiez que Docker tourne : `docker ps`

### "Module not found"
→ Réinstallez les dépendances : `npm install`

## 🎯 Prochaines étapes

1. ✅ Backend fonctionnel
2. 🔄 Connecter le frontend Angular à l'API
3. 🎨 Créer un panel d'administration (optionnel)
4. 🚀 Déployer en production

---

**C'est tout ! Votre backend est prêt à l'emploi ! 🎉**

