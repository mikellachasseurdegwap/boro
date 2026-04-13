import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Charger les variables d'environnement
dotenv.config();

// Import des routes
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Import du middleware de gestion des erreurs
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Route de test (racine)
app.get("/", (req, res) => {
  res.json({ 
    message: "API Bôrô Kulture OK",
    version: "1.0.0",
    endpoints: {
      auth: "/auth",
      posts: "/posts",
      users: "/users"
    }
  });
});

// Routes de l'API
app.use('/auth', authRoutes);
app.use('/posts', postRoutes);
app.use('/users', userRoutes);

// Middleware de gestion des erreurs (toujours en dernier)
app.use(errorHandler);

// Démarrage du serveur
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📡 API disponible sur http://localhost:${PORT}`);
});
