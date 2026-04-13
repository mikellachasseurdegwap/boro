import * as userService from '../services/userService.js';

// Récupérer un utilisateur par ID avec ses posts (GET /users/:id)
export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// Récupérer tous les utilisateurs (GET /users)
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
};
