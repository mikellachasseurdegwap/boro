import prisma from './prisma.js';

// Récupérer un utilisateur par son ID avec ses posts
export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      posts: {
        include: {
          likes: {
            select: {
              userId: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }
    }
  });

  if (!user) {
    throw new Error('Utilisateur non trouvé');
  }

  return user;
};

// Récupérer tous les utilisateurs (sans leurs posts, pour la liste)
export const getAllUsers = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      _count: {
        select: {
          posts: true
        }
      }
    }
  });

  return users;
};
