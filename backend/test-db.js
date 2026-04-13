import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testConnection() {
  console.log('🔌 Test de connexion à PostgreSQL...\n');
  
  try {
    // Test 1 : Connexion
    await prisma.$connect();
    console.log('✅ Connexion réussie !\n');
    
    // Test 2 : Compter les utilisateurs
    const userCount = await prisma.user.count();
    console.log(`📊 Utilisateurs dans la base : ${userCount}\n`);
    
    // Test 3 : Compter les posts
    const postCount = await prisma.post.count();
    console.log(`📊 Posts dans la base : ${postCount}\n`);
    
    console.log('🎉 Tous les tests ont réussi !');
    console.log('La base de données est correctement configurée.');
    
  } catch (error) {
    console.error('❌ Erreur de connexion :\n');
    console.error(error.message);
    
    if (error.message.includes('5433')) {
      console.log('\n💡 Le port 5433 est le port Docker.');
      console.log('Modifie ton .env pour utiliser le port 5432 :');
      console.log('DATABASE_URL="postgresql://postgres@localhost:5432/borokulture?schema=public"');
    }
    
    if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.log('\n💡 La base de données n\'existe pas.');
      console.log('Crée-la avec : psql -U postgres -c "CREATE DATABASE borokulture;"');
    }
    
    if (error.message.includes('Connection refused')) {
      console.log('\n💡 PostgreSQL n\'est pas démarré.');
      console.log('Lance-le avec : brew services start postgresql@15');
    }
    
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Déconnexion.');
  }
}

testConnection();
