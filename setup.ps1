# Script d'installation automatique pour DioDio Backend
# PowerShell Script

Write-Host "🚀 Installation du Backend DioDio Glow Skin" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si Node.js est installé
Write-Host "Vérification de Node.js..." -ForegroundColor Yellow
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js n'est pas installé !" -ForegroundColor Red
    Write-Host "Téléchargez-le depuis https://nodejs.org" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js version: $(node --version)" -ForegroundColor Green

# Vérifier si Docker est installé
Write-Host "Vérification de Docker..." -ForegroundColor Yellow
if (!(Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "⚠️  Docker n'est pas installé !" -ForegroundColor Yellow
    Write-Host "Téléchargez Docker Desktop depuis https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    $continueWithoutDocker = Read-Host "Voulez-vous continuer sans Docker? (y/n)"
    if ($continueWithoutDocker -ne "y") {
        exit 1
    }
} else {
    Write-Host "✅ Docker version: $(docker --version)" -ForegroundColor Green
}

Write-Host ""
Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erreur lors de l'installation des dépendances" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Dépendances installées" -ForegroundColor Green

# Créer le fichier .env s'il n'existe pas
Write-Host ""
Write-Host "🔧 Configuration de l'environnement..." -ForegroundColor Yellow
if (!(Test-Path .env)) {
    if (Test-Path .env.example) {
        Copy-Item .env.example .env
        Write-Host "✅ Fichier .env créé depuis .env.example" -ForegroundColor Green
    } else {
        # Créer un fichier .env par défaut
        @"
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
"@ | Out-File -FilePath .env -Encoding UTF8
        Write-Host "✅ Fichier .env créé avec la configuration par défaut" -ForegroundColor Green
    }
} else {
    Write-Host "✅ Fichier .env existe déjà" -ForegroundColor Green
}

# Démarrer Docker si disponible
if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host ""
    Write-Host "🐳 Démarrage de PostgreSQL avec Docker..." -ForegroundColor Yellow
    
    # Vérifier si Docker est en cours d'exécution
    $dockerRunning = docker info 2>$null
    if ($LASTEXITCODE -ne 0) {
        Write-Host "⚠️  Docker n'est pas en cours d'exécution" -ForegroundColor Yellow
        Write-Host "Veuillez démarrer Docker Desktop et relancer ce script" -ForegroundColor Yellow
    } else {
        docker-compose up -d
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ PostgreSQL démarré" -ForegroundColor Green
            
            # Attendre que PostgreSQL soit prêt
            Write-Host ""
            Write-Host "⏳ Attente du démarrage de PostgreSQL (10 secondes)..." -ForegroundColor Yellow
            Start-Sleep -Seconds 10
            
            # Initialiser la base de données
            Write-Host ""
            Write-Host "🌱 Initialisation de la base de données..." -ForegroundColor Yellow
            npm run seed
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Base de données initialisée avec succès" -ForegroundColor Green
            } else {
                Write-Host "⚠️  Erreur lors de l'initialisation de la base de données" -ForegroundColor Yellow
                Write-Host "Vous pouvez le faire manuellement avec: npm run seed" -ForegroundColor Yellow
            }
        } else {
            Write-Host "❌ Erreur lors du démarrage de PostgreSQL" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "✨ Installation terminée !" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Prochaines étapes:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Démarrer le serveur en mode développement:" -ForegroundColor White
Write-Host "   npm run start:dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Le serveur sera disponible sur:" -ForegroundColor White
Write-Host "   http://localhost:3000/api" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Tester l'API:" -ForegroundColor White
Write-Host "   http://localhost:3000/api/products" -ForegroundColor Cyan
Write-Host ""
Write-Host "4. Accéder à pgAdmin (optionnel):" -ForegroundColor White
Write-Host "   http://localhost:5050" -ForegroundColor Cyan
Write-Host "   Email: admin@diodio.com | Password: admin" -ForegroundColor Gray
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - README.md : Documentation complète" -ForegroundColor White
Write-Host "   - QUICK_START.md : Guide de démarrage rapide" -ForegroundColor White
Write-Host "   - INTEGRATION_FRONTEND.md : Intégration avec Angular" -ForegroundColor White
Write-Host ""
Write-Host "Bonne coding ! 🚀" -ForegroundColor Green

