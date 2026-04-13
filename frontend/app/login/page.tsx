'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, setToken } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  
  // États du formulaire
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Fonction de connexion
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    try {
      // Appel API login
      const data = await login(email, password);
      
      // Stockage du token
      setToken(data.token);
      
      // Redirection vers le feed
      router.push('/feed');
      
    } catch (err: any) {
      console.log('Erreur login:', err.message);
      setError(err.message);
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Connexion</h1>

      {/* Message d'erreur */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email :</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Mot de passe :</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '5px' }}
          />
        </div>

        <button type="submit" style={{ padding: '10px 20px' }}>
          Se connecter
        </button>
      </form>

      <p style={{ marginTop: '20px' }}>
        Pas de compte ? <a href="/register">S'inscrire</a>
      </p>
    </div>
  );
}
