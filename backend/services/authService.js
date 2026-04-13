import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from './prisma.js';

// Inscription d'un nouvel utilisateur
export const registerUser = async (email, password, name) => {
  // Vérifier si l'email existe déjà
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error('Cet email est déjà utilisé');
  }

  // Hasher le mot de passe (10 rounds de salt)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Créer l'utilisateur
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name
    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true
    }
  });

  return user;
};

// Connexion d'un utilisateur
export const loginUser = async (email, password) => {
  // Trouver l'utilisateur par email
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error('Email ou mot de passe incorrect');
  }

  // Vérifier le mot de passe
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Email ou mot de passe incorrect');
  }

  // Générer le token JWT
  const secret = process.env.JWT_SECRET || 'votre_secret_temporaire';
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    secret,
    { expiresIn: '24h' }
  );

  // Retourner le token et les infos utilisateur (sans le password)
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  };
};
