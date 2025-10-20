# 🏗️ Architecture du Backend DioDio

## 📐 Vue d'ensemble

Le backend est construit avec une architecture modulaire en couches utilisant NestJS.

```
Client (Angular)
      ↓
   [CORS]
      ↓
 Controllers (Routes API)
      ↓
  Services (Logique métier)
      ↓
  Repositories (TypeORM)
      ↓
  PostgreSQL
```

## 📁 Structure des Modules

Chaque module suit le pattern MVC adapté à NestJS :

```
module/
├── dto/                    # Data Transfer Objects
│   ├── create-*.dto.ts    # DTO pour création
│   └── update-*.dto.ts    # DTO pour mise à jour
├── *.entity.ts            # Entité de base de données
├── *.service.ts           # Logique métier
├── *.controller.ts        # Routes et endpoints
└── *.module.ts            # Configuration du module
```

## 🔌 Modules Disponibles

### 1. Categories Module

**Entité**: `Category`
- id, name, icon, categoryId
- Relation OneToMany avec Product

**Endpoints**:
- GET /api/categories
- GET /api/categories/:id
- GET /api/categories/by-category-id/:categoryId
- POST /api/categories
- PATCH /api/categories/:id
- DELETE /api/categories/:id

**Cas d'usage**:
- Organisation des produits
- Navigation dans le catalogue
- Filtrage des produits

---

### 2. Products Module

**Entité**: `Product`
- id, name, description, benefits, ingredients, price, image, featured
- Relation ManyToOne avec Category

**Endpoints**:
- GET /api/products
- GET /api/products?categoryId=:id
- GET /api/products/featured
- GET /api/products/:id
- POST /api/products
- PATCH /api/products/:id
- DELETE /api/products/:id

**Cas d'usage**:
- Affichage du catalogue
- Page produit détaillée
- Produits mis en avant
- Recherche et filtrage

---

### 3. Testimonials Module

**Entité**: `Testimonial`
- id, name, location, message, rating, image, featured, published

**Endpoints**:
- GET /api/testimonials
- GET /api/testimonials/published
- GET /api/testimonials/featured
- GET /api/testimonials/:id
- POST /api/testimonials
- PATCH /api/testimonials/:id
- DELETE /api/testimonials/:id

**Cas d'usage**:
- Affichage des avis clients
- Modération des témoignages
- Témoignages vedettes
- Preuve sociale

---

### 4. Contacts Module

**Entité**: `Contact`
- id, name, email, phone, subject, message, read, replied

**Endpoints**:
- GET /api/contacts
- GET /api/contacts/unread
- GET /api/contacts/:id
- POST /api/contacts
- PATCH /api/contacts/:id
- PATCH /api/contacts/:id/read
- PATCH /api/contacts/:id/replied
- DELETE /api/contacts/:id

**Cas d'usage**:
- Formulaire de contact
- Gestion des messages
- Suivi des réponses
- CRM basique

---

### 5. Database Module

**Services**:
- SeedService : Initialisation des données

**Fonctionnalités**:
- Création automatique des tables
- Peuplement de la base avec des données de test
- Script de seed réutilisable

## 🔐 Sécurité et Validation

### Validation des Données

Toutes les entrées sont validées avec `class-validator` :

```typescript
@IsString()
@IsNotEmpty()
name: string;

@IsEmail()
email: string;

@IsInt()
@Min(1)
@Max(5)
rating: number;
```

### CORS

Configuré pour accepter uniquement le frontend Angular :
- Origine : `http://localhost:4200` (dev)
- Méthodes : GET, POST, PATCH, DELETE
- Credentials : true

### Variables d'Environnement

Toutes les configurations sensibles sont dans `.env` :
- Identifiants de base de données
- Port du serveur
- URL du frontend
- Mode (development/production)

## 💾 Base de Données

### Relations

```
Category
   ↓ (OneToMany)
Product

Testimonial (standalone)

Contact (standalone)
```

### Migrations

En mode développement, `synchronize: true` crée automatiquement les tables.

⚠️ **Production** : Désactiver `synchronize` et utiliser des migrations TypeORM.

### Indexation

- `categoryId` : Unique index
- `email` dans Contact : Pas d'index (messages multiples possibles)
- Timestamps automatiques (createdAt, updatedAt)

## 🔄 Flux de Données

### Exemple : Récupérer les produits

```
1. Client → GET /api/products
2. Controller.findAll()
3. Service.findAll()
4. Repository.find({ relations: ['category'] })
5. PostgreSQL query
6. Résultat transformé en JSON
7. Envoi au client
```

### Exemple : Créer un produit

```
1. Client → POST /api/products + body
2. ValidationPipe valide le DTO
3. Controller.create(dto)
4. Service.create(dto)
5. Repository.create() + save()
6. PostgreSQL INSERT
7. Retour du produit créé
8. Réponse 201 Created
```

## 🚀 Performance

### Optimisations

1. **Eager Loading** : Relations chargées avec `relations: ['category']`
2. **Pagination** : À implémenter pour de gros catalogues
3. **Cache** : Possibilité d'ajouter Redis
4. **Connection Pooling** : Géré par TypeORM

### Scalabilité

- Architecture modulaire : facile d'ajouter des modules
- Stateless : peut être répliqué horizontalement
- Docker : déploiement facile

## 🧪 Tests

### Structure de test recommandée

```
*.spec.ts     → Tests unitaires (services, controllers)
*.e2e-spec.ts → Tests end-to-end (API)
```

### Commandes

```bash
npm run test         # Tests unitaires
npm run test:watch   # Mode watch
npm run test:cov     # Couverture
npm run test:e2e     # Tests e2e
```

## 📊 Monitoring (à implémenter)

Recommandations pour la production :

1. **Logs** : Winston ou Pino
2. **APM** : New Relic ou Datadog
3. **Errors** : Sentry
4. **Health Check** : Endpoint `/health`

## 🔮 Évolutions Futures

### Court terme
- [ ] Pagination sur les listes
- [ ] Recherche full-text
- [ ] Upload d'images
- [ ] Authentification admin

### Moyen terme
- [ ] Dashboard d'administration
- [ ] Analytics produits
- [ ] Notifications email
- [ ] Export de données

### Long terme
- [ ] Multi-langue
- [ ] API GraphQL
- [ ] Microservices
- [ ] Redis cache

## 📚 Standards de Code

### Conventions de nommage
- Fichiers : kebab-case (`product.entity.ts`)
- Classes : PascalCase (`ProductService`)
- Méthodes : camelCase (`findAll()`)
- Constantes : UPPER_SNAKE_CASE

### Organisation
- Un fichier = une classe
- Imports groupés par type
- DTOs séparés des entities
- Services réutilisables

### Best Practices
- ✅ Utiliser les DTOs pour la validation
- ✅ Gérer les erreurs avec des exceptions NestJS
- ✅ Toujours typer les retours de fonction
- ✅ Relations explicites dans les entités
- ✅ Configuration centralisée

---

**Cette architecture est conçue pour être simple, maintenable et évolutive.**







