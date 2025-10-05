// Configuration de la connexion à PostgreSQL avec Sequelize
const { Sequelize } = require('sequelize');
require('dotenv').config();

// Créer une instance Sequelize avec les paramètres de connexion
const sequelize = new Sequelize(
  process.env.DB_NAME,      // Nom de la base
  process.env.DB_USER,      // Utilisateur
  process.env.DB_PASSWORD,  // Mot de passe
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,          // Désactiver les logs SQL (mettre true pour debug)
    pool: {
      max: 5,                // Nombre maximum de connexions
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Fonction pour tester la connexion
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion à PostgreSQL réussie');
    
    // Synchroniser les modèles avec la base de données
    await sequelize.sync({ alter: true }); // alter: true pour mettre à jour les tables
    console.log('✅ Base de données synchronisée');
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };