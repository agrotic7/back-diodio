# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2025-10-15

### 🎉 Version Initiale

#### ✨ Ajouté

**Infrastructure**
- Configuration NestJS avec TypeScript
- Intégration TypeORM pour PostgreSQL
- Docker Compose pour PostgreSQL et pgAdmin
- Variables d'environnement (.env)
- Configuration CORS pour Angular

**Modules API**
- Module Products (Produits)
  - CRUD complet
  - Filtrage par catégorie
  - Produits vedettes
  - Relations avec catégories
- Module Categories (Catégories)
  - CRUD complet
  - Relations avec produits
- Module Testimonials (Témoignages)
  - CRUD complet
  - Filtrage publié/non publié
  - Témoignages vedettes
  - Système de notation (1-5 étoiles)
- Module Contacts (Messages de contact)
  - CRUD complet
  - Système de statut (lu/non lu, répondu)
  - Filtrage des messages non lus

**Validation**
- DTOs pour tous les modules
- Validation avec class-validator
- Transformation automatique des données
- Gestion globale des erreurs

**Base de données**
- 4 entités avec relations TypeORM
- Timestamps automatiques (createdAt, updatedAt)
- Migrations automatiques en développement
- Script de seed avec données de test

**Documentation**
- README.md complet
- Guide de démarrage rapide (QUICK_START.md)
- Guide d'intégration frontend (INTEGRATION_FRONTEND.md)
- Documentation architecture (ARCHITECTURE.md)
- Index de documentation (INDEX_DOCUMENTATION.md)
- Script d'installation PowerShell (setup.ps1)

**DevOps**
- Docker Compose pour environnement de développement
- Scripts npm pour développement et production
- Linting avec ESLint
- Tests unitaires et e2e configurés

#### 🗄️ Schéma de Base de Données

**Entités créées**:
```
categories
  - id (UUID)
  - name (string)
  - icon (string)
  - categoryId (string, unique)
  - createdAt, updatedAt

products
  - id (UUID)
  - name (string)
  - description (text)
  - benefits (array)
  - ingredients (text)
  - price (string)
  - image (string)
  - featured (boolean)
  - category_id (FK → categories)
  - createdAt, updatedAt

testimonials
  - id (UUID)
  - name (string)
  - location (string, nullable)
  - message (text)
  - rating (int, 1-5)
  - image (string, nullable)
  - featured (boolean)
  - published (boolean)
  - createdAt, updatedAt

contacts
  - id (UUID)
  - name (string)
  - email (string)
  - phone (string, nullable)
  - subject (string)
  - message (text)
  - read (boolean)
  - replied (boolean)
  - createdAt
```

#### 📡 API Endpoints

**Products** (15 produits en seed)
- GET /api/products
- GET /api/products?categoryId=:id
- GET /api/products/featured
- GET /api/products/:id
- POST /api/products
- PATCH /api/products/:id
- DELETE /api/products/:id

**Categories** (5 catégories en seed)
- GET /api/categories
- GET /api/categories/:id
- GET /api/categories/by-category-id/:categoryId
- POST /api/categories
- PATCH /api/categories/:id
- DELETE /api/categories/:id

**Testimonials** (5 témoignages en seed)
- GET /api/testimonials
- GET /api/testimonials/published
- GET /api/testimonials/featured
- GET /api/testimonials/:id
- POST /api/testimonials
- PATCH /api/testimonials/:id
- DELETE /api/testimonials/:id

**Contacts**
- GET /api/contacts
- GET /api/contacts/unread
- GET /api/contacts/:id
- POST /api/contacts
- PATCH /api/contacts/:id
- PATCH /api/contacts/:id/read
- PATCH /api/contacts/:id/replied
- DELETE /api/contacts/:id

#### 🔧 Configuration

**Dépendances principales**:
- @nestjs/common: ^11.0.1
- @nestjs/core: ^11.0.1
- @nestjs/typeorm: ^10.0.1
- @nestjs/config: ^3.1.1
- typeorm: ^0.3.19
- pg: ^8.11.3
- class-validator: ^0.14.1
- class-transformer: ^0.5.1

**DevDependencies**:
- @nestjs/cli: ^11.0.0
- @nestjs/testing: ^11.0.1
- typescript: ^5.7.3
- eslint: ^9.18.0
- jest: ^30.0.0

#### 📊 Métriques

- **Lignes de code**: ~2000+
- **Fichiers TypeScript**: 40+
- **Modules**: 5 (App, Products, Categories, Testimonials, Contacts, Database)
- **Endpoints API**: 28
- **Entités**: 4
- **DTOs**: 8
- **Tests**: Structure configurée

---

## [À Venir]

### Version 1.1.0 (Prévu)

#### 🚀 Fonctionnalités prévues
- [ ] Authentification JWT pour admin
- [ ] Upload d'images (Cloudinary/S3)
- [ ] Pagination sur les listes
- [ ] Recherche full-text sur produits
- [ ] Filtres avancés
- [ ] Export CSV des contacts

#### 🔐 Sécurité
- [ ] Rate limiting
- [ ] Helmet.js pour headers sécurisés
- [ ] Validation renforcée
- [ ] Logs d'audit

#### 📈 Performance
- [ ] Cache Redis
- [ ] Compression des réponses
- [ ] Optimisation des requêtes SQL

#### 📚 Documentation
- [ ] Swagger/OpenAPI
- [ ] Postman Collection
- [ ] Guide de contribution

### Version 1.2.0 (Futur)

- [ ] Panel d'administration
- [ ] Notifications email
- [ ] Analytics produits
- [ ] Système de commande
- [ ] Multi-langue
- [ ] WebSockets pour notifications temps réel

---

## Notes de Version

### Comment utiliser ce changelog

**Added** : Nouvelles fonctionnalités
**Changed** : Modifications de fonctionnalités existantes
**Deprecated** : Fonctionnalités obsolètes mais encore supportées
**Removed** : Fonctionnalités supprimées
**Fixed** : Corrections de bugs
**Security** : Correctifs de sécurité

### Versioning

```
MAJOR.MINOR.PATCH

MAJOR : Changements incompatibles avec l'API
MINOR : Nouvelles fonctionnalités compatibles
PATCH : Corrections de bugs
```

---

**Maintenu par**: Équipe DioDio Glow Skin
**Dernière mise à jour**: 15 Octobre 2025







