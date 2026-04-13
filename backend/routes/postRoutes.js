import express from 'express';
import { createPost, getAllPosts, getPostById, deletePost } from '../controllers/postController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// GET /posts - Récupérer tous les posts (public)
router.get('/', getAllPosts);

// GET /posts/:id - Récupérer un post (public)
router.get('/:id', getPostById);

// POST /posts - Créer un post (protégé)
router.post('/', authenticateToken, createPost);

// DELETE /posts/:id - Supprimer un post (protégé)
router.delete('/:id', authenticateToken, deletePost);

export default router;
