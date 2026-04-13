import jwt from 'jsonwebtoken';

// Middleware pour vérifier le token JWT
export const authenticateToken = (req, res, next) => {
  // Récupérer le token du header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ error: 'Accès refusé. Token manquant.' });
  }

  try {
    // Vérifier le token
    const secret = process.env.JWT_SECRET || 'votre_secret_temporaire';
    const decoded = jwt.verify(token, secret);
    
    // Ajouter les infos de l'utilisateur à la requête
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Token invalide ou expiré.' });
  }
};
