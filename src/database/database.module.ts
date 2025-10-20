import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { Category } from '../categories/category.entity';
import { Product } from '../products/product.entity';
import { Testimonial } from '../testimonials/testimonial.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category, Product, Testimonial])],
  providers: [SeedService],
  exports: [SeedService],
})
export class DatabaseModule {}







