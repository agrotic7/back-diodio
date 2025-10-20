import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ProductsService } from '../products/products.service';

async function fixGammeImages() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const productsService = app.get(ProductsService);

  try {
    console.log('🔧 Correction des chemins des images des gammes...\n');

    // Récupérer tous les produits
    const allProducts = await productsService.findAll();
    
    // Filtrer les gammes
    const gammeProducts = allProducts.filter(p => p.name.toLowerCase().includes('gamme'));
    
    console.log(`📦 ${gammeProducts.length} produits "Gamme" trouvés\n`);

    for (const product of gammeProducts) {
      const oldImage = product.image;
      
      // Corriger le chemin : ajouter / au début si nécessaire
      let newImage = oldImage;
      if (oldImage && !oldImage.startsWith('/') && !oldImage.startsWith('http')) {
        newImage = '/' + oldImage;
      }
      
      if (oldImage !== newImage) {
        console.log(`🔄 Correction: ${product.name}`);
        console.log(`   Ancien: ${oldImage}`);
        console.log(`   Nouveau: ${newImage}`);
        
        await productsService.update(product.id, { image: newImage } as any);
        console.log(`   ✅ Corrigé!\n`);
      } else {
        console.log(`✓ ${product.name} - Chemin déjà correct`);
      }
    }

    console.log('\n🎉 Correction terminée!\n');

    // Afficher les chemins finaux
    const updatedProducts = await productsService.findAll();
    const updatedGammes = updatedProducts.filter(p => p.name.toLowerCase().includes('gamme'));
    
    console.log('📋 Chemins des images après correction:');
    updatedGammes.forEach(p => {
      console.log(`   ${p.name}: ${p.image}`);
    });
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await app.close();
  }
}

// Exécuter le script
fixGammeImages()
  .then(() => {
    console.log('\n✨ Script terminé!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
  });

