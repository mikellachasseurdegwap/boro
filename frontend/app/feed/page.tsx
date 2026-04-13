'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getPosts, createPost, getToken, removeToken, Post } from '@/lib/api';

export default function FeedPage() {
  const router = useRouter();
  
  // États pour les posts
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  
  // États pour le formulaire de création
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [creating, setCreating] = useState(false);

  // Vérifier connexion et charger posts au démarrage
  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push('/login');
      return;
    }
    
    loadPosts();
  }, [router]);

  // Fonction pour charger les posts
  async function loadPosts() {
    try {
      setLoading(true);
      const data = await getPosts();
      setPosts(data);
    } catch (err: any) {
      console.log('Erreur chargement posts:', err.message);
    } finally {
      setLoading(false);
    }
  }

  // Fonction pour créer un post
  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault();
    
    if (!title.trim()) {
      console.log('Erreur: titre vide');
      return;
    }
    
    setCreating(true);
    
    try {
      // Appel API avec token automatique (dans createPost)
      await createPost(title, content);
      
      // Vider les champs
      setTitle('');
      setContent('');
      
      // Recharger les posts
      await loadPosts();
      
    } catch (err: any) {
      console.log('Erreur création post:', err.message);
    } finally {
      setCreating(false);
    }
  }

  // Fonction de déconnexion
  function handleLogout() {
    removeToken();
    router.push('/login');
  }

  // Affichage chargement
  if (loading) {
    return <div style={{ padding: '20px' }}>Chargement...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Header avec logout */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Feed</h1>
        <button onClick={handleLogout} style={{ padding: '5px 10px' }}>
          Déconnexion
        </button>
      </div>

      {/* Formulaire de création de post */}
      <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc' }}>
        <h2>Créer un post</h2>
        
        <form onSubmit={handleCreatePost}>
          <div style={{ marginBottom: '10px' }}>
            <label>Titre :</label><br />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={creating}
              style={{ width: '100%', padding: '5px' }}
            />
          </div>

          <div style={{ marginBottom: '10px' }}>
            <label>Contenu :</label><br />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={creating}
              style={{ width: '100%', padding: '5px', minHeight: '80px' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={creating}
            style={{ padding: '8px 15px' }}
          >
            {creating ? 'Création...' : 'Créer'}
          </button>
        </form>
      </div>

      {/* Liste des posts */}
      <div>
        <h2>Posts</h2>
        
        {posts.length === 0 ? (
          <p>Aucun post pour le moment.</p>
        ) : (
          posts.map((post) => (
            <div 
              key={post.id} 
              style={{ 
                marginBottom: '15px', 
                padding: '10px', 
                border: '1px solid #ddd',
                backgroundColor: '#f9f9f9'
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.content || 'Pas de contenu'}</p>
              <small>Par: {post.user.email}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
