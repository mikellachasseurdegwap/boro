'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const token = getToken();
    
    if (token) {
      // Rediriger vers le feed si connecté
      router.push('/feed');
    } else {
      // Rediriger vers login si non connecté
      router.push('/login');
    }
  }, [router]);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Redirection...</p>
    </div>
  );
}
