import * as postService from '../services/postService.js';

// Créer un post (POST /posts)
export const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.userId; // Récupéré du token JWT

    // Validation
    if (!title) {
      return res.status(400).json({ 
        error: 'Le titre est requis' 
      });
    }

    const post = await postService.createPost(title, content, userId);
    
    res.status(201).json({
      message: 'Post créé avec succès',
      post
    });
  } catch (error) {
    next(error);
  }
};

// Récupérer tous les posts (GET /posts)
export const getAllPosts = async (req, res, next) => {
  try {
    const posts = await postService.getAllPosts();
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

// Récupérer un post par ID (GET /posts/:id)
export const getPostById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await postService.getPostById(id);
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// Supprimer un post (DELETE /posts/:id)
export const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId; // Récupéré du token JWT

    const result = await postService.deletePost(id, userId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
