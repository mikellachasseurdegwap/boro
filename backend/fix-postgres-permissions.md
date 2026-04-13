# Guide : Réparer les permissions PostgreSQL sur Mac

## Problème
Erreur : `P1010: User 'postgres' was denied access on the database 'borokulture.public'`

## Causes possibles
1. L'utilisateur `postgres` n'existe pas sur Mac (Homebrew utilise ton user Mac)
2. L'utilisateur n'a pas de mot de passe configuré
3. Les droits d'accès ne sont pas accordés
4. La méthode d'authentification peer/md5 est mal configurée

---

## ÉTAPE 1 : Identifier ton utilisateur PostgreSQL

Sur Mac avec Homebrew, PostgreSQL utilise souvent **ton nom d'utilisateur Mac** au lieu de `postgres`.

### Commande pour vérifier :
```bash
whoami
```
Note ce nom (ex: `mikelange`)

### Se connecter à PostgreSQL :
```bash
psql postgres
```
Si ça marche, ton user Mac est déjà configuré.

Si ça ne marche pas :
```bash
sudo -u postgres psql postgres
```
Ou :
```bash
psql -U postgres postgres
```

---

## ÉTAPE 2 : Voir tous les utilisateurs PostgreSQL

Une fois connecté dans `psql` :

```sql
\du
```
ou :
```sql
SELECT usename FROM pg_user;
```

**Résultat attendu :**
- Liste des utilisateurs
- Cherche ton nom d'utilisateur Mac ou `postgres`

---

## ÉTAPE 3 : Solution A - Utiliser ton user Mac (RECOMMANDÉ)

C'est la solution la plus simple sur Mac.

### 3.1 Créer l'utilisateur (si n'existe pas)
```sql
CREATE USER ton_nom_mac WITH LOGIN;
```

Remplace `ton_nom_mac` par le résultat de `whoami`.

### 3.2 Créer la base de données
```sql
CREATE DATABASE borokulture;
```

### 3.3 Donner les droits
```sql
GRANT ALL PRIVILEGES ON DATABASE borokulture TO ton_nom_mac;
ALTER DATABASE borokulture OWNER TO ton_nom_mac;
```

### 3.4 Configurer le fichier .env
```env
DATABASE_URL="postgresql://ton_nom_mac@localhost:5432/borokulture?schema=public"
```

**Pas de mot de passe nécessaire** (authentification peer).

---

## ÉTAPE 4 : Solution B - Configurer l'utilisateur postgres

Si tu veux vraiment utiliser l'utilisateur `postgres` :

### 4.1 Créer l'utilisateur postgres
```sql
CREATE USER postgres WITH LOGIN PASSWORD 'ton_mot_de_passe';
```

### 4.2 Créer la base
```sql
CREATE DATABASE borokulture;
```

### 4.3 Donner les droits
```sql
GRANT ALL PRIVILEGES ON DATABASE borokulture TO postgres;
ALTER DATABASE borokulture OWNER TO postgres;
```

### 4.4 Configurer le fichier .env
```env
DATABASE_URL="postgresql://postgres:ton_mot_de_passe@localhost:5432/borokulture?schema=public"
```

---

## ÉTAPE 5 : Vérifier la méthode d'authentification

Si les solutions ci-dessus ne marchent pas, vérifier le fichier `pg_hba.conf` :

### Trouver le fichier :
```bash
brew info postgresql@15
```
Cherche la ligne avec le chemin de configuration.

Ou :
```bash
find /usr/local/var -name "pg_hba.conf" 2>/dev/null
```

### Modifier le fichier :
```bash
nano /usr/local/var/postgresql@15/pg_hba.conf
```

**Changer cette ligne :**
```
local   all             all                                     peer
```

**En :**
```
local   all             all                                     trust
```

Ou :
```
local   all             all                                     md5
```

### Redémarrer PostgreSQL :
```bash
brew services restart postgresql@15
```

---

## ÉTAPE 6 : Tester avec Prisma

### 6.1 Générer le client
```bash
cd backend
npx prisma generate
```

### 6.2 Lancer les migrations
```bash
npx prisma migrate dev
```

### 6.3 Ouvrir Prisma Studio
```bash
npx prisma studio
```
Doit s'ouvrir sur http://localhost:5555

---

## ÉTAPE 7 : Script de test

Créer `backend/test-permissions.js` :

```javascript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function test() {
  try {
    await prisma.$connect();
    console.log('✅ Connexion réussie !');
    
    const users = await prisma.user.count();
    console.log(`📊 Utilisateurs : ${users}`);
    
  } catch (error) {
    console.error('❌ Erreur :', error.message);
    
    if (error.message.includes('denied access')) {
      console.log('\n💡 Problème de permissions détecté.');
      console.log('1. Vérifie ton utilisateur : whoami');
      console.log('2. Mets à jour ton .env avec ton user Mac');
      console.log('3. Ou configure un mot de passe pour postgres');
    }
  } finally {
    await prisma.$disconnect();
  }
}

test();
```

Lancer :
```bash
node test-permissions.js
```

---

## Résumé des commandes psql essentielles

| Commande | Description |
|----------|-------------|
| `\du` | Liste les utilisateurs |
| `\l` | Liste les bases de données |
| `\c borokulture` | Se connecter à une base |
| `\dt` | Liste les tables |
| `CREATE USER nom WITH LOGIN;` | Créer un utilisateur |
| `CREATE DATABASE nom;` | Créer une base |
| `GRANT ALL PRIVILEGES ON DATABASE nom TO user;` | Donner les droits |
| `ALTER DATABASE nom OWNER TO user;` | Changer le propriétaire |
| `\q` | Quitter psql |

---

## Configuration .env finale

### Option 1 : Sans mot de passe (user Mac)
```env
DATABASE_URL="postgresql://ton_user_mac@localhost:5432/borokulture?schema=public"
```

### Option 2 : Avec mot de passe
```env
DATABASE_URL="postgresql://user:motdepasse@localhost:5432/borokulture?schema=public"
```

### Option 3 : URL complète
```env
DATABASE_URL="postgresql://user:motdepasse@localhost:5432/borokulture?schema=public&connection_limit=5"
