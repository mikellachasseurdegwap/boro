import express from 'express';
import { getUserById, getAllUsers } from '../controllers/userController.js';

const router = express.Router();

// GET /users - Récupérer tous les utilisateurs (public)
router.get('/', getAllUsers);

// GET /users/:id - Récupérer un utilisateur avec ses posts (public)
router.get('/:id', getUserById);

export default router;
