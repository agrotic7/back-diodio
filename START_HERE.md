# 🚀 Commencer Ici - Backend DioDio Glow Skin

Bienvenue dans le backend de DioDio Glow Skin ! Ce fichier vous guide pour démarrer rapidement.

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir :

- ✅ **Node.js** (v18 ou supérieur) - [Télécharger](https://nodejs.org)
- ✅ Un éditeur de code (VS Code recommandé)

### Base de Données (choisissez une option) :

**Option 1 : Neon PostgreSQL** (Recommandé) ⭐
- ✅ Gratuit, serverless, aucune installation
- ✅ [Créer un compte Neon](https://neon.tech)
- 📖 Voir [NEON_SETUP.md](NEON_SETUP.md) pour le guide complet

**Option 2 : Docker PostgreSQL** (Local)
- ✅ **Docker Desktop** - [Télécharger](https://www.docker.com/products/docker-desktop)
- 📖 Voir [README.md](README.md) pour le guide Docker

## ⚡ Installation Rapide (Recommandé)

### Option 1 : Script Automatique (1 minute)

Ouvrez PowerShell dans ce dossier et exécutez :

```powershell
.\setup.ps1
```

✨ Le script va :
- Vérifier Node.js et Docker
- Installer les dépendances
- Créer le fichier .env
- Démarrer PostgreSQL
- Initialiser la base de données

### Option 2 : Installation Manuelle (3 minutes)

```bash
# 1. Installer les dépendances
npm install

# 2. Créer le fichier .env (copier .env.example)
# Ou créez-le manuellement avec les valeurs par défaut

# 3. Démarrer PostgreSQL avec Docker
docker-compose up -d

# 4. Attendre 10 secondes puis initialiser la base de données
npm run seed

# 5. Démarrer le serveur
npm run start:dev
```

## 🎯 Vérification

### Le backend fonctionne si :

1. **Le serveur démarre** : Vous voyez `🚀 Application is running on: http://localhost:3000/api`

2. **L'API répond** : Ouvrez http://localhost:3000/api/products dans votre navigateur
   → Vous devriez voir une liste de produits en JSON

3. **PostgreSQL fonctionne** : Exécutez `docker ps`
   → Vous devriez voir `diodio_postgres` et `diodio_pgadmin`

### Tests rapides

```bash
# Tester l'API
curl http://localhost:3000/api/products

# Ou ouvrez dans le navigateur :
http://localhost:3000/api/products
http://localhost:3000/api/categories
http://localhost:3000/api/testimonials/published
```

## 📚 Documentation

Maintenant que le backend fonctionne, consultez :

### 🎓 Pour Débuter
1. **[QUICK_START.md](QUICK_START.md)** - Guide de démarrage détaillé (5 min)
2. **[README.md](README.md)** - Documentation complète de référence

### 🔗 Pour Intégrer
3. **[INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md)** - Connecter Angular au backend

### 🏗️ Pour Développer
4. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Comprendre l'architecture
5. **[INDEX_DOCUMENTATION.md](INDEX_DOCUMENTATION.md)** - Index complet

## 🎨 Prochaines Étapes

### 1. Explorer l'API

Ouvrez **pgAdmin** pour voir la base de données :
- URL : http://localhost:5050
- Email : `admin@diodio.com`
- Password : `admin`

Ajoutez le serveur PostgreSQL :
- Host : `postgres`
- Port : `5432`
- Username : `postgres`
- Password : `postgres`
- Database : `diodio_db`

### 2. Tester les Endpoints

Installez **Thunder Client** (VS Code) ou **Postman** et testez :

```http
GET http://localhost:3000/api/products
GET http://localhost:3000/api/categories
GET http://localhost:3000/api/testimonials/published

POST http://localhost:3000/api/contacts
Content-Type: application/json

{
  "name": "Test",
  "email": "test@example.com",
  "subject": "Test",
  "message": "Ceci est un test"
}
```

### 3. Connecter le Frontend Angular

Suivez le guide **[INTEGRATION_FRONTEND.md](INTEGRATION_FRONTEND.md)** pour :
- Créer le service API dans Angular
- Connecter les composants à l'API
- Remplacer les données hardcodées

### 4. Développer de Nouvelles Fonctionnalités

Consultez **[ARCHITECTURE.md](ARCHITECTURE.md)** pour :
- Comprendre la structure des modules
- Ajouter de nouveaux endpoints
- Créer de nouvelles entités

## 🛠️ Commandes Utiles

```bash
# Développement
npm run start:dev        # Démarrer avec hot-reload
npm run seed             # Réinitialiser la base de données

# Docker
docker-compose up -d     # Démarrer PostgreSQL
docker-compose down      # Arrêter PostgreSQL
docker-compose logs -f   # Voir les logs

# Tests
npm run test             # Tests unitaires
npm run test:e2e         # Tests end-to-end
npm run lint             # Vérifier le code

# Production
npm run build            # Compiler
npm run start:prod       # Démarrer en production
```

## ❓ Problèmes Courants

### "Port 5432 already in use"
→ Un PostgreSQL local tourne. Arrêtez-le ou changez le port dans `docker-compose.yml`

### "Cannot connect to database"
→ Vérifiez que Docker est démarré : `docker ps`

### "Module not found"
→ Réinstallez les dépendances : `rm -rf node_modules && npm install`

### Autres problèmes
→ Consultez la section Troubleshooting dans [README.md](README.md#-troubleshooting)

## 🎉 Tout fonctionne ?

Félicitations ! Votre backend est opérationnel ! 🚀

**Checklist finale** :
- ✅ Serveur démarré sur http://localhost:3000/api
- ✅ PostgreSQL en cours d'exécution
- ✅ Base de données initialisée avec des données
- ✅ API testée et fonctionnelle

**Prochaines étapes** :
1. Explorez la documentation
2. Testez tous les endpoints
3. Connectez le frontend Angular
4. Développez de nouvelles fonctionnalités

## 📞 Besoin d'Aide ?

- 📖 **Documentation** : Lisez [INDEX_DOCUMENTATION.md](INDEX_DOCUMENTATION.md)
- 🐛 **Bug** : Vérifiez [README.md - Troubleshooting](README.md#-troubleshooting)
- 💡 **Question** : Consultez [ARCHITECTURE.md](ARCHITECTURE.md)
- 📧 **Contact** : contact@diodioglowskin.com

---

## 🗺️ Carte de la Documentation

```
START_HERE.md (Vous êtes ici) 👈
    ↓
QUICK_START.md (Guide détaillé)
    ↓
README.md (Référence complète)
    ↓
    ├── INTEGRATION_FRONTEND.md (Pour le frontend)
    ├── ARCHITECTURE.md (Pour le développement)
    └── INDEX_DOCUMENTATION.md (Index complet)
```

---

**Bon développement ! 💪**

*DioDio Glow Skin - Backend API v1.0.0*

