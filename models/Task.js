// Entity Task : Représente une tâche dans la base de données
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Task = sequelize.define('Task', {
  // ID auto-incrémenté (clé primaire)
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  
  // Titre de la tâche (obligatoire)
  titre: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Le titre ne peut pas être vide'
      },
      len: {
        args: [3, 255],
        msg: 'Le titre doit contenir entre 3 et 255 caractères'
      }
    }
  },
  
  // Description de la tâche (optionnelle)
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: ''
  },
  
  // Statut de la tâche (terminée ou non)
  terminee: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: false
  },
  
  // Priorité de la tâche
  priorite: {
    type: DataTypes.ENUM('basse', 'moyenne', 'haute'),
    defaultValue: 'moyenne',
    allowNull: false
  },
  
  // Date d'échéance (optionnelle)
  date_echeance: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  // Options du modèle
  tableName: 'tasks',           // Nom de la table dans PostgreSQL
  timestamps: true,             // Ajoute createdAt et updatedAt
  underscored: true,           // Utilise snake_case pour les colonnes
});

module.exports = Task;