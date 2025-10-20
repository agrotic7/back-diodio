# 🔗 Intégration Frontend Angular avec le Backend

## 📋 Modifications à apporter au frontend

### 1. Créer un service pour l'API

Créez le fichier `DioDioGlowSkin/src/app/services/api.service.ts` :

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Product {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  ingredients: string;
  price: string;
  image: string;
  featured: boolean;
  category: Category;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  categoryId: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location?: string;
  message: string;
  rating: number;
  image?: string;
  featured: boolean;
  published: boolean;
}

export interface Contact {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Products
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products?categoryId=${categoryId}`);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/featured`);
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getCategory(id: string): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/categories/${id}`);
  }

  // Testimonials
  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.apiUrl}/testimonials/published`);
  }

  getFeaturedTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.apiUrl}/testimonials/featured`);
  }

  // Contacts
  sendContactMessage(contact: Contact): Observable<any> {
    return this.http.post(`${this.apiUrl}/contacts`, contact);
  }
}
```

### 2. Configurer l'environnement

**`DioDioGlowSkin/src/environments/environment.ts`** (développement) :
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

**`DioDioGlowSkin/src/environments/environment.prod.ts`** (production) :
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://votre-domaine.com/api'
};
```

### 3. Importer HttpClientModule

Dans `DioDioGlowSkin/src/app/app.config.ts`, ajoutez :

```typescript
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(), // Ajouter cette ligne
  ]
};
```

### 4. Modifier le composant Products

**`DioDioGlowSkin/src/app/pages/products/products.component.ts`** :

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Product, Category } from '../../services/api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  selectedCategory: string = 'all';
  categories: Category[] = [];
  products: Product[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.apiService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des catégories:', err);
        this.error = 'Impossible de charger les catégories';
      }
    });
  }

  loadProducts() {
    this.loading = true;
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits:', err);
        this.error = 'Impossible de charger les produits';
        this.loading = false;
      }
    });
  }

  get filteredProducts() {
    if (this.selectedCategory === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category.id === this.selectedCategory);
  }

  get featuredProducts() {
    return this.products.filter(p => p.featured);
  }

  selectCategory(categoryId: string) {
    this.selectedCategory = categoryId;
  }

  getCategoryName(): string {
    if (this.selectedCategory === 'all') {
      return 'Tous nos produits';
    }
    const category = this.categories.find(c => c.id === this.selectedCategory);
    return category ? category.name : 'Tous nos produits';
  }
}
```

### 5. Modifier le composant Testimonials

**`DioDioGlowSkin/src/app/pages/testimonials/testimonials.component.ts`** :

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Testimonial } from '../../services/api.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit {
  testimonials: Testimonial[] = [];
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.apiService.getTestimonials().subscribe({
      next: (data) => {
        this.testimonials = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des témoignages:', err);
        this.loading = false;
      }
    });
  }

  getRatingStars(rating: number): string[] {
    return Array(rating).fill('⭐');
  }
}
```

### 6. Modifier le composant Contact

**`DioDioGlowSkin/src/app/pages/contact/contact.component.ts`** :

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitted = false;
  error = false;
  loading = false;

  constructor(private apiService: ApiService) {}

  onSubmit() {
    this.loading = true;
    this.submitted = false;
    this.error = false;

    this.apiService.sendContactMessage(this.contactForm).subscribe({
      next: () => {
        this.submitted = true;
        this.loading = false;
        this.resetForm();
      },
      error: (err) => {
        console.error('Erreur lors de l\'envoi du message:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}
```

### 7. Ajouter FormsModule si nécessaire

Dans le composant contact, importez `FormsModule` pour utiliser `[(ngModel)]`.

## 🚀 Démarrage

### 1. Démarrer le backend

```bash
cd back_dio-dio
docker-compose up -d
npm run start:dev
```

Backend disponible sur : http://localhost:3000/api

### 2. Démarrer le frontend

```bash
cd DioDioGlowSkin
npm start
```

Frontend disponible sur : http://localhost:4200

## ✅ Vérification

1. Ouvrez http://localhost:4200
2. Les produits doivent se charger depuis l'API
3. Les témoignages doivent se charger depuis l'API
4. Le formulaire de contact doit envoyer les données à l'API

## 🔍 Debug

### Vérifier que l'API fonctionne

Ouvrez dans votre navigateur :
- http://localhost:3000/api/products
- http://localhost:3000/api/categories
- http://localhost:3000/api/testimonials/published

Vous devriez voir du JSON.

### Vérifier les requêtes dans le frontend

Ouvrez les DevTools (F12) → Network → XHR pour voir les requêtes API.

### CORS Issues

Si vous avez des erreurs CORS :
1. Vérifiez que le backend tourne sur le port 3000
2. Vérifiez la variable `FRONTEND_URL` dans `.env` du backend
3. Redémarrez le backend après modification

## 📦 Build pour la production

### Backend

```bash
cd back_dio-dio
npm run build
npm run start:prod
```

### Frontend

```bash
cd DioDioGlowSkin
ng build --configuration production
```

Les fichiers seront dans `dist/DioDioGlowSkin/browser/`.

## 🌐 Déploiement

### Backend

Options recommandées :
- **Heroku** (facile)
- **Railway** (facile)
- **VPS** avec PM2 (contrôle total)
- **Docker** sur VPS

### Frontend

Options recommandées :
- **Vercel** (facile, gratuit)
- **Netlify** (facile, gratuit)
- **Firebase Hosting**
- **GitHub Pages**

### Base de données

Pour la production, utilisez :
- **Heroku Postgres**
- **Railway Postgres**
- **Supabase**
- **ElephantSQL**

N'oubliez pas de mettre à jour les variables d'environnement !

---

**Votre stack complète Angular + NestJS + PostgreSQL est prête ! 🎉**

