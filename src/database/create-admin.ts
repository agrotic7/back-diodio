import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcrypt';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersRepository = app.get(getRepositoryToken(User));

  try {
    // Vérifier si un admin existe déjà
    const existingAdmin = await usersRepository.findOne({ where: { email: 'mamediarrathiam64@gmail.com' } });

    if (existingAdmin) {
      console.log('⚠️  Un administrateur existe déjà avec l\'email mamediarrathiam64@gmail.com');
      console.log('📧 Email:', existingAdmin.email);
      return;
    }

    // Créer l'administrateur
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    
    const admin = usersRepository.create({
      email: 'mamediarrathiam64@gmail.com',
      password: hashedPassword,
      role: 'admin',
      isActive: true,
    });

    await usersRepository.save(admin);

    console.log('✅ Administrateur créé avec succès !');
    console.log('📧 Email: mamediarrathiam64@gmail.com');
    console.log('🔑 Mot de passe: Admin@123');
    console.log('⚠️  IMPORTANT: Changez ce mot de passe après la première connexion !');
  } catch (error) {
    console.error('❌ Erreur lors de la création de l\'administrateur:', error);
    throw error;
  } finally {
    await app.close();
  }
}

bootstrap();



