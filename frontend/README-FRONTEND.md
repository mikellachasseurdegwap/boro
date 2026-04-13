# Frontend Bôrô Kulture

## 📁 Structure des fichiers

```
frontend/
├── app/
│   ├── page.tsx          → Page d'accueil (liens vers login/feed)
│   ├── login/
│   │   └── page.tsx      → Page de connexion
│   └── feed/
│       └── page.tsx      → Page des posts (protégée)
├── lib/
│   └── api.ts            → Client API (fetch)
└── ...
```

## 🚀 Comment lancer

### 1. Démarrer le backend (dans un terminal)
```bash
cd backend
npm run dev
```
Le backend tourne sur http://localhost:3001

### 2. Démarrer le frontend (dans un autre terminal)
```bash
cd frontend
npm run dev
```
Le frontend tourne sur http://localhost:3000

## 📋 Fonctionnalités

### Page /login
- Formulaire email + mot de passe
- Appel API `POST /auth/login`
- Stockage du token dans `localStorage`
- Redirection vers `/feed`

### Page /feed
- Vérifie si l'utilisateur est connecté (token dans localStorage)
- Affiche la liste des posts
- Bouton "Nouveau post" avec formulaire
- Envoie le token dans le header `Authorization: Bearer TOKEN`

## 🔑 Clés du code

### Client API (`lib/api.ts`)
```typescript
// Stockage du token
localStorage.setItem('token', token);
localStorage.getItem('token');
localStorage.removeItem('token');

// Appel avec token
fetch('http://localhost:3001/posts', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### Protection des routes
```typescript
useEffect(() => {
  const token = getToken();
  if (!token) {
    router.push('/login'); // Redirection si pas connecté
  }
}, [router]);
```

## 🧪 Comment tester

1. **Créer un compte** via le backend (ou utiliser l'API directement)
2. Aller sur http://localhost:3000
3. Cliquer "Se connecter"
4. Se connecter avec email + password
5. Voir les posts et en créer un nouveau

## 📝 Notes importantes

- `'use client'` en haut des pages = utilisation de React hooks (useState, useEffect)
- `useRouter()` de Next.js pour la navigation
- `localStorage` pour persister le token côté client
- Pas besoin d'Axios, fetch API suffit
