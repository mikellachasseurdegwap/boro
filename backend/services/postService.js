import prisma from './prisma.js';

// Créer un nouveau post
export const createPost = async (title, content, userId) => {
  const post = await prisma.post.create({
    data: {
      title,
      content,
      userId
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true
        }
      },
      likes: true
    }
  });

  return post;
};

// Récupérer tous les posts (avec l'auteur et les likes)
export const getAllPosts = async () => {
  const posts = await prisma.post.findMany({
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true
        }
      },
      likes: {
        select: {
          userId: true
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return posts;
};

// Récupérer un post par son ID
export const getPostById = async (id) => {
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true
        }
      },
      likes: {
        include: {
          user: {
            select: {
              id: true,
              name: true
            }
          }
        }
      }
    }
  });

  if (!post) {
    throw new Error('Post non trouvé');
  }

  return post;
};

// Supprimer un post (vérifier que l'utilisateur est le propriétaire)
export const deletePost = async (id, userId) => {
  // Vérifier que le post existe et appartient à l'utilisateur
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    throw new Error('Post non trouvé');
  }

  if (post.userId !== userId) {
    throw new Error('Vous n\'êtes pas autorisé à supprimer ce post');
  }

  // Supprimer le post
  await prisma.post.delete({
    where: { id }
  });

  return { message: 'Post supprimé avec succès' };
};
