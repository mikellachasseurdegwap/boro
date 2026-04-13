import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST /auth/register - Créer un compte
router.post('/register', register);

// POST /auth/login - Se connecter
router.post('/login', login);

export default router;
