const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
require('dotenv').config();

const { connectDB } = require('./config/database');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'TODO-List API Documentation'
}));

// Route d'accueil
app.get('/', (req, res) => {
  res.json({
    message: '🚀 API TODO-List MVC',
    version: '1.0.0',
    documentation: 'http://localhost:3000/api-docs',
    endpoints: {
      tasks: '/api/tasks',
      stats: '/api/tasks/stats'
    }
  });
});

// Routes de l'API
app.use('/api/tasks', taskRoutes);

// Gestion des routes non trouvées
app.use((req, res) => {
  res.status(404).json({
    error: 'Route non trouvée'
  });
});

// Démarrer le serveur
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Serveur sur http://localhost:${PORT}`);
      console.log(`📚 Documentation Swagger: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;