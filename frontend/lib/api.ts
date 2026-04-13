// Client API simple pour communiquer avec le backend
// Base URL de l'API backend
const API_URL = 'http://localhost:3001';

// Type pour un Post
export interface Post {
  id: string;
  title: string;
  content: string | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: {
    id: string;
    email: string;
    name: string | null;
  };
  likes: any[];
}

// Type pour la réponse de login
export interface LoginResponse {
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    name: string | null;
  };
}

// Fonction utilitaire pour récupérer le token stocké
export function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
}

// Fonction utilitaire pour stocker le token
export function setToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
}

// Fonction utilitaire pour supprimer le token (déconnexion)
export function removeToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }
}

// Fonction d'inscription
export async function register(email: string, password: string, name?: string): Promise<{ message: string; user: any }> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password, name }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Erreur d'inscription");
  }

  return response.json();
}

// Fonction de login
export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Erreur de connexion');
  }

  return response.json();
}

// Fonction pour récupérer tous les posts
export async function getPosts(): Promise<Post[]> {
  const response = await fetch(`${API_URL}/posts`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des posts');
  }

  return response.json();
}

// Fonction pour créer un post (nécessite un token)
export async function createPost(title: string, content: string): Promise<Post> {
  const token = getToken();
  
  if (!token) {
    throw new Error('Vous devez être connecté pour créer un post');
  }

  const response = await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ title, content }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Erreur lors de la création du post');
  }

  return response.json();
}
