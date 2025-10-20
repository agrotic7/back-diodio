# 📚 Index de la Documentation - Backend DioDio

Bienvenue dans la documentation complète du backend DioDio Glow Skin !

## 🎯 Par où commencer ?

### 👋 Nouveau sur le projet ?
1. **[START_HERE.md](START_HERE.md)** - Commencez ici !
2. **[NEON_QUICKSTART.md](NEON_QUICKSTART.md)** - Installation rapide avec Neon (3 min) ⭐
3. **[QUICK_START.md](QUICK_START.md)** - Guide de démarrage complet (5 min)
4. **[README.md](README.md)** - Documentation complète

### 🔧 Installation

**Avec Neon (Recommandé)** ⭐
- **[NEON_QUICKSTART.md](NEON_QUICKSTART.md)** - Installation ultra-rapide (3 minutes)
- **[NEON_SETUP.md](NEON_SETUP.md)** - Guide détaillé Neon

**Avec Docker**
- **Script automatique** : Exécutez `setup.ps1` (PowerShell)
- **Installation manuelle** : Suivez le [QUICK_START.md](QUICK_START.md)

### 🎨 Intégration Frontend
- **[INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md)** - Guide complet pour connecter Angular au backend

### 🏗️ Comprendre l'architecture
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Architecture détaillée, modules, flux de données

## 📖 Documentation par Sujet

### Installation et Configuration

| Document | Description | Quand l'utiliser |
|----------|-------------|------------------|
| [QUICK_START.md](QUICK_START.md) | Installation rapide | Premier lancement |
| [README.md](README.md) | Documentation complète | Référence complète |
| setup.ps1 | Script d'installation | Installation automatique |

### Développement

| Document | Description | Quand l'utiliser |
|----------|-------------|------------------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Architecture du système | Comprendre le code |
| [INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md) | Connexion Angular | Intégrer le frontend |

### Référence API

Tous les endpoints sont documentés dans [README.md](README.md#-endpoints-api)

## 🗂️ Structure des Fichiers

```
back_dio-dio/
├── 📄 Documentation
│   ├── README.md                    # Documentation principale
│   ├── QUICK_START.md              # Démarrage rapide
│   ├── INTEGRATION_FRONTEND.md     # Intégration Angular
│   ├── ARCHITECTURE.md             # Architecture détaillée
│   ├── INDEX_DOCUMENTATION.md      # Ce fichier
│   └── setup.ps1                   # Script d'installation
│
├── 🐳 Docker
│   └── docker-compose.yml          # PostgreSQL + pgAdmin
│
├── ⚙️ Configuration
│   ├── .env.example                # Exemple de configuration
│   ├── .gitignore                  # Fichiers ignorés par Git
│   ├── nest-cli.json              # Config NestJS CLI
│   ├── tsconfig.json              # Config TypeScript
│   └── package.json               # Dépendances npm
│
└── 💻 Code Source (src/)
    ├── categories/                 # Module catégories
    ├── products/                   # Module produits
    ├── testimonials/              # Module témoignages
    ├── contacts/                  # Module contacts
    ├── database/                  # Seed et migration
    ├── config/                    # Configuration BDD
    ├── app.module.ts             # Module racine
    └── main.ts                   # Point d'entrée
```

## 🚀 Commandes Rapides

### Installation

```bash
# Automatique (recommandé)
.\setup.ps1

# Manuelle
npm install
docker-compose up -d
npm run seed
```

### Développement

```bash
npm run start:dev        # Démarrer en mode watch
npm run seed             # Réinitialiser la BDD
docker-compose logs -f   # Voir les logs Docker
```

### Production

```bash
npm run build            # Compiler
npm run start:prod       # Démarrer en production
```

### Tests

```bash
npm run test             # Tests unitaires
npm run test:e2e         # Tests end-to-end
npm run test:cov         # Couverture de code
```

## 📡 Endpoints API Principaux

### Produits
- `GET /api/products` - Liste des produits
- `GET /api/products/featured` - Produits en vedette
- `POST /api/products` - Créer un produit

### Catégories
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer une catégorie

### Témoignages
- `GET /api/testimonials/published` - Témoignages publiés
- `POST /api/testimonials` - Créer un témoignage

### Contacts
- `POST /api/contacts` - Envoyer un message
- `GET /api/contacts/unread` - Messages non lus

📝 Voir [README.md](README.md#-endpoints-api) pour la liste complète

## 🎓 Guides par Cas d'Usage

### Je veux...

#### ...installer le projet pour la première fois
1. Exécutez `.\setup.ps1`
2. Ou suivez [QUICK_START.md](QUICK_START.md)

#### ...comprendre l'architecture
→ Lisez [ARCHITECTURE.md](ARCHITECTURE.md)

#### ...connecter le frontend Angular
→ Suivez [INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md)

#### ...ajouter un nouveau module
1. Créez la structure dans `src/nouveau-module/`
2. Créez entity, dto, service, controller, module
3. Importez le module dans `app.module.ts`
4. Inspirez-vous des modules existants

#### ...modifier la base de données
1. Modifiez l'entité dans `*.entity.ts`
2. En dev, les changements sont automatiques (`synchronize: true`)
3. En prod, créez une migration TypeORM

#### ...tester l'API
1. Démarrez le serveur : `npm run start:dev`
2. Ouvrez http://localhost:3000/api/products
3. Ou utilisez Postman/Thunder Client

#### ...voir les données en base
1. Ouvrez http://localhost:5050 (pgAdmin)
2. Connectez-vous : admin@diodio.com / admin
3. Ajoutez le serveur PostgreSQL

#### ...déployer en production
1. Choisissez un hébergeur (Heroku, Railway, VPS)
2. Configurez les variables d'environnement
3. Déployez la base de données séparément
4. Build et déployez : `npm run build && npm run start:prod`

## 🐛 Résolution de Problèmes

### Erreur "Port 5432 already in use"
→ Voir [README.md](README.md#-troubleshooting)

### "Cannot connect to database"
→ Vérifiez Docker : `docker ps`
→ Vérifiez `.env`

### "Module not found"
→ Réinstallez : `npm install`

### Autres problèmes
→ Consultez [README.md - Troubleshooting](README.md#-troubleshooting)

## 📞 Support

### Documentation
- 📘 README complet : [README.md](README.md)
- 🚀 Démarrage rapide : [QUICK_START.md](QUICK_START.md)
- 🏗️ Architecture : [ARCHITECTURE.md](ARCHITECTURE.md)
- 🔗 Intégration : [INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md)

### Ressources Externes
- [Documentation NestJS](https://docs.nestjs.com/)
- [Documentation TypeORM](https://typeorm.io/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

### Contact
Pour toute question sur le projet DioDio :
📧 contact@diodioglowskin.com

## 🎯 Checklist de Démarrage

- [ ] Node.js installé (v18+)
- [ ] Docker installé et démarré
- [ ] Projet cloné
- [ ] Dépendances installées (`npm install`)
- [ ] Fichier `.env` créé
- [ ] PostgreSQL démarré (`docker-compose up -d`)
- [ ] Base de données initialisée (`npm run seed`)
- [ ] Serveur démarré (`npm run start:dev`)
- [ ] API testée (http://localhost:3000/api/products)

## 📊 Métriques du Projet

- **4 Modules** : Products, Categories, Testimonials, Contacts
- **20+ Endpoints API** : REST API complet
- **4 Entités** : Avec relations TypeORM
- **8+ DTOs** : Validation complète
- **Docker** : PostgreSQL + pgAdmin
- **TypeScript** : 100% typé
- **Documentation** : 5 fichiers complets

## 🎉 Prêt à Coder !

Vous avez maintenant toutes les informations nécessaires pour :
- ✅ Installer le projet
- ✅ Comprendre l'architecture
- ✅ Développer de nouvelles fonctionnalités
- ✅ Intégrer avec le frontend
- ✅ Déployer en production

**Bon développement ! 🚀**

---

*Dernière mise à jour : Octobre 2025*
*Version du Backend : 1.0.0*

