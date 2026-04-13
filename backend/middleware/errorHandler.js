// Middleware de gestion globale des erreurs
export const errorHandler = (err, req, res, next) => {
  console.error('Erreur:', err);

  // Erreur Prisma (base de données)
  if (err.code && err.code.startsWith('P')) {
    if (err.code === 'P2002') {
      return res.status(409).json({ 
        error: 'Cette valeur existe déjà (contrainte unique).' 
      });
    }
    if (err.code === 'P2025') {
      return res.status(404).json({ 
        error: 'Ressource non trouvée.' 
      });
    }
    return res.status(400).json({ 
      error: 'Erreur de base de données.' 
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Token invalide.' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expiré.' });
  }

  // Erreur par défaut
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erreur serveur interne';

  res.status(statusCode).json({ error: message });
};
