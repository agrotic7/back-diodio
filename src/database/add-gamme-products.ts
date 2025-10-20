import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ProductsService } from '../products/products.service';
import { CategoriesService } from '../categories/categories.service';

async function addGammeProducts() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const productsService = app.get(ProductsService);
  const categoriesService = app.get(CategoriesService);

  try {
    // Récupérer toutes les catégories pour obtenir les IDs
    const categories = await categoriesService.findAll();
    console.log('📁 Catégories disponibles:', categories.map(c => `${c.name} (ID: ${c.id})`));

    // Trouver l'ID de la catégorie "Gammes" ou créer une nouvelle catégorie
    let gammeCategory = categories.find(c => c.name.toLowerCase().includes('gamme'));
    
    if (!gammeCategory) {
      console.log('🆕 Création de la catégorie "Gammes"...');
      gammeCategory = await categoriesService.create({
        name: 'Gammes Complètes',
        icon: '🎁',
        categoryId: 'gammes'
      });
      console.log('✅ Catégorie "Gammes" créée avec ID:', gammeCategory.id);
    }

    // Produits à ajouter basés sur les images
    const gammesToAdd = [
      {
        name: 'Gamme GM Complète - Teint Noir Bio Naturel',
        description: 'Gamme complète pour un soin de peau intégral. Contient: Gommage Nila Bleu, Savon Miracle, Lait de Corps, Gel de Douche, Huile Miracle, Crème de Visage et Chantilly Karité Fondant.',
        price: '45 000 FCFA',
        categoryId: gammeCategory.id,
        image: 'assets/gamme/550858226_18063058814365689_5752088622734383291_n.jpg',
        featured: true,
        benefits: [
          'Routine complète pour teint uniforme',
          '7 produits complémentaires',
          '100% Bio et Naturel',
          'Hydratation complète',
          'Action protectrice et nourrissante',
          'À base de cacao et karité'
        ],
        ingredients: 'Cacao, Karité, Nila Bleu, Huiles naturelles, Nioul-Kour'
      },
      {
        name: 'Gamme Mini Complète - Teint Noir Bio Naturel',
        description: 'Version complète miniature avec 7 produits essentiels. Contient: Lait de Corps, Huile Miracle, Gel de Douche, Savon Miracle, Gommage Nila Bleu, Chantilly Karité Fondant et Crème de Visage.',
        price: '25 000 FCFA',
        categoryId: gammeCategory.id,
        image: 'assets/gamme/551057082_18063058796365689_5623319327867505750_n.jpg',
        featured: true,
        benefits: [
          'Format économique',
          'Routine complète en format mini',
          '100% Bio et Naturel',
          'Idéal pour tester la gamme',
          'Action protectrice et nourrissante',
          'Anti-vergetures avec Chantilly Karité'
        ],
        ingredients: 'Cacao, Karité, Nila Bleu, Huiles naturelles, Nioul-Kour'
      },
      {
        name: 'Gamme Mini - Teint Noir Bio Naturel',
        description: 'Gamme mini pour routine de soin quotidien. Contient: Gel de Douche, Savon Miracle, Huile Miracle, Lait de Corps, Gommage Nila Bleu et Crème de Visage.',
        price: '20 000 FCFA',
        categoryId: gammeCategory.id,
        image: 'assets/gamme/550858480_18063058859365689_7854979940273040566_n.jpg',
        featured: false,
        benefits: [
          '6 produits essentiels',
          'Format pratique et économique',
          '100% Bio et Naturel',
          'Hydratation complète du corps',
          'Action protectrice et nourrissante',
          'Exfoliation avec Gommage Nila Bleu'
        ],
        ingredients: 'Cacao, Karité, Nila Bleu, Huiles naturelles, Nioul-Kour'
      },
      {
        name: 'Gamme Testeur - Teint Noir Bio Naturel',
        description: 'Gamme testeur pour découvrir nos produits. Contient: Savon Miracle, Huile Miracle, Crème de Visage, Lait de Corps et Gommage Nila Bleu.',
        price: '15 000 FCFA',
        categoryId: gammeCategory.id,
        image: 'assets/gamme/551221248_18063058841365689_6007562662312087243_n.jpg',
        featured: false,
        benefits: [
          'Format découverte',
          '5 produits essentiels',
          '100% Bio et Naturel',
          'Idéal pour tester',
          'Soin complet visage et corps',
          'Prix accessible'
        ],
        ingredients: 'Cacao, Karité, Nila Bleu, Huiles naturelles, Nioul-Kour'
      }
    ];

    console.log('\n🎁 Ajout des gammes de produits...\n');

    for (const gamme of gammesToAdd) {
      try {
        const createdProduct = await productsService.create(gamme as any);
        console.log(`✅ ${gamme.name} - ${gamme.price}`);
        console.log(`   ID: ${createdProduct.id}`);
      } catch (error) {
        console.error(`❌ Erreur lors de l'ajout de ${gamme.name}:`, error.message);
      }
    }

    console.log('\n🎉 Toutes les gammes ont été ajoutées avec succès!\n');

    // Vérifier les produits ajoutés
    const allProducts = await productsService.findAll();
    console.log(`📊 Total de produits dans la base: ${allProducts.length}`);
    
    const gammeProducts = allProducts.filter(p => p.name.toLowerCase().includes('gamme'));
    console.log(`📦 Produits "Gamme": ${gammeProducts.length}`);
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await app.close();
  }
}

// Exécuter le script
addGammeProducts()
  .then(() => {
    console.log('✨ Script terminé avec succès!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
  });

