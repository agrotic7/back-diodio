# DioDio Glow Skin - Backend API

Backend NestJS avec PostgreSQL pour gérer les données dynamiques du site DioDio Glow Skin.

## 🚀 Technologies

- **NestJS** - Framework Node.js progressif
- **TypeORM** - ORM pour TypeScript et JavaScript
- **PostgreSQL** - Base de données relationnelle
- **Docker** - Conteneurisation de PostgreSQL
- **Class-validator** - Validation des données
- **Class-transformer** - Transformation des objets

## 📁 Structure du Projet

```
back_dio-dio/
├── src/
│   ├── categories/          # Module des catégories
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── category.entity.ts
│   │   ├── categories.controller.ts
│   │   ├── categories.service.ts
│   │   └── categories.module.ts
│   ├── products/           # Module des produits
│   │   ├── dto/
│   │   ├── product.entity.ts
│   │   ├── products.controller.ts
│   │   ├── products.service.ts
│   │   └── products.module.ts
│   ├── testimonials/       # Module des témoignages
│   │   ├── dto/
│   │   ├── testimonial.entity.ts
│   │   ├── testimonials.controller.ts
│   │   ├── testimonials.service.ts
│   │   └── testimonials.module.ts
│   ├── contacts/           # Module des contacts
│   │   ├── dto/
│   │   ├── contact.entity.ts
│   │   ├── contacts.controller.ts
│   │   ├── contacts.service.ts
│   │   └── contacts.module.ts
│   ├── database/           # Configuration et seed
│   │   ├── seed.service.ts
│   │   ├── seed.ts
│   │   └── database.module.ts
│   ├── config/             # Configuration de la BDD
│   │   └── database.config.ts
│   ├── app.module.ts
│   └── main.ts
├── docker-compose.yml      # Configuration Docker
└── .env                    # Variables d'environnement
```

## 🛠️ Installation

### Choix de la Base de Données

Ce projet supporte deux options pour PostgreSQL :

#### Option 1 : Neon PostgreSQL (Recommandé) ⭐

**Avantages** : Serverless, gratuit, aucune installation, production-ready

📖 **Guide complet** : [NEON_SETUP.md](NEON_SETUP.md)  
⚡ **Guide rapide** : [NEON_QUICKSTART.md](NEON_QUICKSTART.md)

**Installation rapide** :
1. Créez un compte sur [neon.tech](https://neon.tech)
2. Créez un projet et copiez la connection string
3. Créez `.env` :
   ```env
   DATABASE_URL=postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
   PORT=3000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:4200
   ```

#### Option 2 : Docker PostgreSQL (Local)

**Avantages** : Contrôle total, développement offline

### Installation Détaillée

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer les variables d'environnement

**Pour Neon** : Voir [NEON_QUICKSTART.md](NEON_QUICKSTART.md)

**Pour Docker** : Créez un fichier `.env` à la racine du projet :

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=diodio_db

# Application Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:4200
```

### 3. Démarrer PostgreSQL (Docker uniquement)

```bash
docker-compose up -d
```

Cela démarre :
- **PostgreSQL** sur le port 5432
- **pgAdmin** sur http://localhost:5050 (mamediarrathiam64@gmail.com / admin)

### 4. Initialiser la base de données avec des données

```bash
npm run seed
```

### 5. Démarrer le serveur

```bash
# Mode développement avec watch
npm run start:dev

# Mode production
npm run build
npm run start:prod
```

L'API sera disponible sur http://localhost:3000/api

## 📡 Endpoints API

### Catégories

- `GET /api/categories` - Récupérer toutes les catégories
- `GET /api/categories/:id` - Récupérer une catégorie par ID
- `GET /api/categories/by-category-id/:categoryId` - Récupérer une catégorie par categoryId
- `POST /api/categories` - Créer une catégorie
- `PATCH /api/categories/:id` - Mettre à jour une catégorie
- `DELETE /api/categories/:id` - Supprimer une catégorie

### Produits

- `GET /api/products` - Récupérer tous les produits
- `GET /api/products?categoryId=:id` - Récupérer les produits par catégorie
- `GET /api/products/featured` - Récupérer les produits mis en avant
- `GET /api/products/:id` - Récupérer un produit par ID
- `POST /api/products` - Créer un produit
- `PATCH /api/products/:id` - Mettre à jour un produit
- `DELETE /api/products/:id` - Supprimer un produit

### Témoignages

- `GET /api/testimonials` - Récupérer tous les témoignages
- `GET /api/testimonials/published` - Récupérer les témoignages publiés
- `GET /api/testimonials/featured` - Récupérer les témoignages mis en avant
- `GET /api/testimonials/:id` - Récupérer un témoignage par ID
- `POST /api/testimonials` - Créer un témoignage
- `PATCH /api/testimonials/:id` - Mettre à jour un témoignage
- `DELETE /api/testimonials/:id` - Supprimer un témoignage

### Contacts

- `GET /api/contacts` - Récupérer tous les messages de contact
- `GET /api/contacts/unread` - Récupérer les messages non lus
- `GET /api/contacts/:id` - Récupérer un message par ID
- `POST /api/contacts` - Créer un message de contact
- `PATCH /api/contacts/:id` - Mettre à jour un message
- `PATCH /api/contacts/:id/read` - Marquer comme lu
- `PATCH /api/contacts/:id/replied` - Marquer comme répondu
- `DELETE /api/contacts/:id` - Supprimer un message

## 📦 Exemples de Requêtes

### Créer un produit

```bash
POST /api/products
Content-Type: application/json

{
  "name": "Savon Miracle",
  "description": "Un savon qui fait des miracles",
  "benefits": ["Nettoie", "Hydrate", "Illumine"],
  "ingredients": "Karité, coco, vanille",
  "price": "5000 FCFA",
  "image": "assets/products/savon-miracle.jpg",
  "featured": true,
  "categoryId": "uuid-de-la-categorie"
}
```

### Créer un message de contact

```bash
POST /api/contacts
Content-Type: application/json

{
  "name": "Aminata Diallo",
  "email": "aminata@example.com",
  "phone": "+221 78 451 09 09",
  "subject": "Question sur un produit",
  "message": "Je voudrais en savoir plus sur le savon caramel..."
}
```

## 🐳 Docker

### Commandes Docker utiles

```bash
# Démarrer les services
docker-compose up -d

# Arrêter les services
docker-compose down

# Voir les logs
docker-compose logs -f postgres

# Redémarrer PostgreSQL
docker-compose restart postgres

# Supprimer les volumes (⚠️ perte de données)
docker-compose down -v
```

### Accéder à pgAdmin

1. Ouvrir http://localhost:5050
2. Se connecter avec :
   - Email: `mamediarrathiam64@gmail.com`
   - Password: `admin`
3. Ajouter un serveur :
   - Host: `postgres`
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres`

## 🔧 Scripts Disponibles

```bash
# Développement
npm run start:dev         # Démarrer en mode watch

# Production
npm run build            # Compiler le projet
npm run start:prod       # Démarrer en production

# Database
npm run seed             # Initialiser la base de données

# Tests
npm run test             # Lancer les tests
npm run test:watch       # Tests en mode watch
npm run test:cov         # Couverture de code
npm run test:e2e         # Tests end-to-end

# Code quality
npm run lint             # Linter le code
npm run format           # Formatter le code
```

## 🌐 CORS

Le CORS est configuré pour accepter les requêtes depuis :
- `http://localhost:4200` (développement Angular)

Pour modifier, éditez la variable `FRONTEND_URL` dans le fichier `.env`.

## 📝 Base de Données

### Schéma

**Categories**
- id (UUID)
- name (string)
- icon (string)
- categoryId (string, unique)
- createdAt, updatedAt

**Products**
- id (UUID)
- name (string)
- description (text)
- benefits (array)
- ingredients (text)
- price (string)
- image (string)
- featured (boolean)
- category (relation)
- createdAt, updatedAt

**Testimonials**
- id (UUID)
- name (string)
- location (string, nullable)
- message (text)
- rating (int, 1-5)
- image (string, nullable)
- featured (boolean)
- published (boolean)
- createdAt, updatedAt

**Contacts**
- id (UUID)
- name (string)
- email (string)
- phone (string, nullable)
- subject (string)
- message (text)
- read (boolean)
- replied (boolean)
- createdAt

## 🚨 Troubleshooting

### PostgreSQL ne démarre pas

```bash
# Vérifier si le port 5432 est déjà utilisé
netstat -an | findstr 5432

# Arrêter PostgreSQL s'il tourne localement
# Puis redémarrer Docker
docker-compose down
docker-compose up -d
```

### Erreur de connexion à la base

1. Vérifier que Docker tourne : `docker ps`
2. Vérifier les credentials dans `.env`
3. Vérifier les logs : `docker-compose logs postgres`

### Réinitialiser la base de données

```bash
# Arrêter et supprimer les volumes
docker-compose down -v

# Redémarrer
docker-compose up -d

# Re-seed
npm run seed
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence privée - DioDio Glow Skin © 2025

## 📧 Contact

Pour toute question : mamediarrathiam64@gmail.com

---

**Fait avec ❤️ pour DioDio Glow Skin**
#   b a c k - d i o d i o  
 