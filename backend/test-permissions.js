import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function test() {
  console.log('🔌 Test de connexion Prisma → PostgreSQL...\n');
  
  try {
    // Test 1 : Connexion
    await prisma.$connect();
    console.log('✅ Connexion réussie !\n');
    
    // Test 2 : Compter les utilisateurs
    const users = await prisma.user.count();
    console.log(`📊 Utilisateurs : ${users}\n`);
    
    // Test 3 : Compter les posts
    const posts = await prisma.post.count();
    console.log(`📊 Posts : ${posts}\n`);
    
    console.log('🎉 Tous les tests ont réussi !');
    console.log('Prisma fonctionne correctement avec PostgreSQL.\n');
    
  } catch (error) {
    console.error('❌ Erreur de connexion :\n');
    console.error(error.message);
    console.log('');
    
    if (error.message.includes('denied access') || error.message.includes('P1010')) {
      console.log('💡 Problème de permissions détecté !\n');
      console.log('Solutions :');
      console.log('1. Vérifie ton utilisateur Mac : whoami');
      console.log('2. Mets à jour ton .env avec ton user Mac :');
      console.log('   DATABASE_URL="postgresql://TON_USER@localhost:5432/borokulture?schema=public"\n');
      console.log('3. Ou configure un mot de passe pour postgres :');
      console.log('   psql postgres');
      console.log('   ALTER USER postgres WITH PASSWORD \'ton_mdp\';');
      console.log('   Puis dans .env :');
      console.log('   DATABASE_URL="postgresql://postgres:ton_mdp@localhost:5432/borokulture?schema=public"\n');
    }
    
    if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.log('💡 La base de données n\'existe pas.');
      console.log('Crée-la avec : psql -c "CREATE DATABASE borokulture;"\n');
    }
    
    if (error.message.includes('Connection refused')) {
      console.log('💡 PostgreSQL n\'est pas démarré.');
      console.log('Lance-le avec : brew services start postgresql@15\n');
    }
    
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Déconnexion.');
  }
}

test();
