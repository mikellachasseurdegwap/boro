import * as authService from '../services/authService.js';

// Inscription (POST /auth/register)
export const register = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;

    // Validation simple
    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email et mot de passe sont requis' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Le mot de passe doit contenir au moins 6 caractères' 
      });
    }

    // Créer l'utilisateur
    const user = await authService.registerUser(email, password, name);
    
    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user
    });
  } catch (error) {
    next(error);
  }
};

// Connexion (POST /auth/login)
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validation simple
    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email et mot de passe sont requis' 
      });
    }

    // Connecter l'utilisateur
    const result = await authService.loginUser(email, password);
    
    res.json({
      message: 'Connexion réussie',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    next(error);
  }
};
