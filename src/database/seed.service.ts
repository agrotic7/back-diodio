import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { Product } from '../products/product.entity';
import { Testimonial } from '../testimonials/testimonial.entity';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Testimonial)
    private testimonialsRepository: Repository<Testimonial>,
  ) {}

  async seed() {
    console.log('🌱 Starting database seeding...');

    // Clear existing data (in correct order for foreign keys)
    const existingProductsCount = await this.productsRepository.count();
    const existingCategoriesCount = await this.categoriesRepository.count();
    const existingTestimonialsCount = await this.testimonialsRepository.count();
    
    if (existingProductsCount > 0 || existingCategoriesCount > 0 || existingTestimonialsCount > 0) {
      console.log('📦 Found existing data, clearing...');
      // Delete products first (they depend on categories)
      if (existingProductsCount > 0) {
        const products = await this.productsRepository.find();
        await this.productsRepository.remove(products);
        console.log(`🗑️  Deleted ${existingProductsCount} products`);
      }
      // Then delete categories
      if (existingCategoriesCount > 0) {
        const categories = await this.categoriesRepository.find();
        await this.categoriesRepository.remove(categories);
        console.log(`🗑️  Deleted ${existingCategoriesCount} categories`);
      }
      // Delete testimonials
      if (existingTestimonialsCount > 0) {
        const testimonials = await this.testimonialsRepository.find();
        await this.testimonialsRepository.remove(testimonials);
        console.log(`🗑️  Deleted ${existingTestimonialsCount} testimonials`);
      }
    }

    // Create categories
    const categories = await this.createCategories();
    console.log(`✅ Created ${categories.length} categories`);

    // Create products
    const products = await this.createProducts(categories);
    console.log(`✅ Created ${products.length} products`);

    // Create testimonials
    const testimonials = await this.createTestimonials();
    console.log(`✅ Created ${testimonials.length} testimonials`);

    console.log('🎉 Database seeding completed!');
  }

  private async createCategories(): Promise<Category[]> {
    const categoriesData = [
      { name: 'Tous les produits', icon: '🌟', categoryId: 'all' },
      { name: 'Savons', icon: '🧼', categoryId: 'savons' },
      { name: 'Laits corporels', icon: '🥛', categoryId: 'laits' },
      { name: 'Huiles', icon: '🌿', categoryId: 'huiles' },
      { name: 'Gommages', icon: '✨', categoryId: 'gommages' },
    ];

    const categories = this.categoriesRepository.create(categoriesData);
    return await this.categoriesRepository.save(categories);
  }

  private async createProducts(categories: Category[]): Promise<Product[]> {
    const savonsCategory = categories.find(c => c.categoryId === 'savons');
    const laitsCategory = categories.find(c => c.categoryId === 'laits');
    const huilesCategory = categories.find(c => c.categoryId === 'huiles');
    const gommagesCategory = categories.find(c => c.categoryId === 'gommages');

    const productsData = [
      // Savons
      {
        name: 'Savon Caramel Éclat',
        description: 'Savon enrichi au beurre de karité et huile de coco pour un teint lumineux et uniforme.',
        benefits: ['Nettoie en douceur', 'Unifie le teint', 'Hydrate profondément'],
        ingredients: 'Beurre de karité, huile de coco, extrait de caramel, glycérine végétale',
        price: '3 500 FCFA',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
        featured: true,
        category: savonsCategory,
      },
      {
        name: 'Savon Éclaircissant Doux',
        description: 'Formule douce à base d\'extraits naturels pour éclaircir progressivement le teint.',
        benefits: ['Éclaircit naturellement', 'Réduit les taches', 'Douceur maximale'],
        ingredients: 'Extrait de papaye, vitamine C, miel, beurre de cacao',
        price: '4 000 FCFA',
        image: 'https://images.unsplash.com/photo-1600857544200-242c02496e5c?w=400&h=400&fit=crop',
        featured: true,
        category: savonsCategory,
      },
      {
        name: 'Savon Réparateur Intense',
        description: 'Savon surgras aux huiles essentielles pour réparer les peaux abîmées et sensibles.',
        benefits: ['Répare les irritations', 'Apaise', 'Régénère la peau'],
        ingredients: 'Huile d\'argan, aloe vera, beurre de karité, huile de nigelle',
        price: '3 800 FCFA',
        image: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=400&h=400&fit=crop',
        featured: false,
        category: savonsCategory,
      },
      {
        name: 'Savon Exfoliant Naturel',
        description: 'Savon exfoliant aux graines de bissap pour éliminer les cellules mortes.',
        benefits: ['Exfolie en douceur', 'Raffermit', 'Peau lisse'],
        ingredients: 'Graines de bissap, huile de baobab, miel, argile verte',
        price: '3 200 FCFA',
        image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop',
        featured: false,
        category: savonsCategory,
      },
      // Laits corporels
      {
        name: 'Lait Caramel Velours',
        description: 'Lait corporel ultra-hydratant pour une peau douce et lumineuse toute la journée.',
        benefits: ['Hydratation 24h', 'Teint éclatant', 'Texture veloutée'],
        ingredients: 'Beurre de karité, huile d\'amande douce, extrait de caramel, vitamine E',
        price: '6 500 FCFA',
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
        featured: true,
        category: laitsCategory,
      },
      {
        name: 'Lait Éclaircissant Premium',
        description: 'Lait éclaircissant à action progressive pour un teint unifié et lumineux.',
        benefits: ['Éclaircit progressivement', 'Nourrit intensément', 'Anti-taches'],
        ingredients: 'Glutathion végétal, vitamine C, huile de carotte, beurre de mangue',
        price: '8 000 FCFA',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
        featured: true,
        category: laitsCategory,
      },
      {
        name: 'Lait Réparateur Intense',
        description: 'Lait ultra-nourrissant pour réparer et protéger les peaux sèches et abîmées.',
        benefits: ['Réparation profonde', 'Protection longue durée', 'Anti-dessèchement'],
        ingredients: 'Beurre de cacao, huile d\'argan, centella asiatica, panthénol',
        price: '7 000 FCFA',
        image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop',
        featured: false,
        category: laitsCategory,
      },
      {
        name: 'Lait Corps Nutrition',
        description: 'Lait corporel quotidien pour une hydratation optimale et un parfum délicat.',
        benefits: ['Hydratation quotidienne', 'Absorption rapide', 'Parfum agréable'],
        ingredients: 'Lait d\'ânesse, huile de jojoba, glycérine, aloe vera',
        price: '5 500 FCFA',
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
        featured: false,
        category: laitsCategory,
      },
      // Huiles
      {
        name: 'Huile Caramel Précieuse',
        description: 'Huile sèche multi-usages pour visage, corps et cheveux. Éclat instantané garanti.',
        benefits: ['Éclat immédiat', 'Nourrit sans graisser', 'Multi-usages'],
        ingredients: 'Huile de baobab, huile d\'argan, vitamine E, extrait de vanille',
        price: '7 500 FCFA',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop&sat=-50',
        featured: true,
        category: huilesCategory,
      },
      {
        name: 'Huile Réparatrice Miracle',
        description: 'Synergie d\'huiles précieuses pour réparer en profondeur et régénérer la peau.',
        benefits: ['Régénération cellulaire', 'Anti-âge', 'Cicatrisante'],
        ingredients: 'Huile de nigelle, huile de figue de barbarie, huile de rose musquée',
        price: '9 500 FCFA',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop&hue=30',
        featured: false,
        category: huilesCategory,
      },
      {
        name: 'Huile Éclat Suprême',
        description: 'Huile illuminatrice pour un teint radieux et une peau satinée.',
        benefits: ['Illumine le teint', 'Texture satinée', 'Anti-oxydante'],
        ingredients: 'Huile de carotte, huile de noyau d\'abricot, vitamine A, beta-carotène',
        price: '6 800 FCFA',
        image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop',
        featured: false,
        category: huilesCategory,
      },
      // Gommages
      {
        name: 'Gommage Corps Douceur',
        description: 'Gommage exfoliant au sucre de canne et huiles précieuses pour une peau douce.',
        benefits: ['Exfoliation douce', 'Peau ultra-douce', 'Stimule la circulation'],
        ingredients: 'Sucre de canne, huile de coco, beurre de karité, miel',
        price: '5 000 FCFA',
        image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop&hue=20',
        featured: false,
        category: gommagesCategory,
      },
      {
        name: 'Gommage Éclat Lumière',
        description: 'Gommage illuminant aux particules dorées pour révéler l\'éclat de votre peau.',
        benefits: ['Révèle l\'éclat', 'Lisse la peau', 'Effet peau neuve'],
        ingredients: 'Poudre de riz, curcuma, papaye, huile d\'amande douce',
        price: '5 500 FCFA',
        image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop&hue=350',
        featured: true,
        category: gommagesCategory,
      },
      {
        name: 'Gommage Réparateur Intense',
        description: 'Gommage nourrissant pour peaux sèches et abîmées, résultat peau régénérée.',
        benefits: ['Régénère', 'Nourrit intensément', 'Apaise'],
        ingredients: 'Argile blanche, beurre de cacao, huile d\'olive, aloe vera',
        price: '4 800 FCFA',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&hue=30',
        featured: false,
        category: gommagesCategory,
      },
    ];

    const products = this.productsRepository.create(productsData);
    return await this.productsRepository.save(products);
  }

  private async createTestimonials(): Promise<Testimonial[]> {
    const testimonialsData = [
      {
        name: 'Aïssatou Diallo',
        location: 'Dakar, Sénégal',
        message: 'DioDio Glow Skin a transformé ma peau ! Le savon caramel est incroyable, ma peau est plus douce et éclatante.',
        rating: 5,
        featured: true,
        published: true,
      },
      {
        name: 'Fatou Sow',
        location: 'Thiès, Sénégal',
        message: 'J\'adore le lait corporel ! Il hydrate vraiment bien et le parfum est divin. Je recommande à 100%.',
        rating: 5,
        featured: true,
        published: true,
      },
      {
        name: 'Marième Ndiaye',
        location: 'Saint-Louis, Sénégal',
        message: 'Les produits sont naturels et efficaces. Mon teint est unifié et ma peau n\'a jamais été aussi belle !',
        rating: 5,
        featured: true,
        published: true,
      },
      {
        name: 'Khady Ba',
        location: 'Ziguinchor, Sénégal',
        message: 'Excellente qualité ! L\'huile caramel sent trop bon et ma peau brille naturellement.',
        rating: 5,
        featured: false,
        published: true,
      },
      {
        name: 'Ndèye Fatou',
        location: 'Kaolack, Sénégal',
        message: 'Je suis cliente depuis 6 mois et je ne changerai pour rien au monde. Produits top !',
        rating: 5,
        featured: false,
        published: true,
      },
    ];

    const testimonials = this.testimonialsRepository.create(testimonialsData);
    return await this.testimonialsRepository.save(testimonials);
  }
}

