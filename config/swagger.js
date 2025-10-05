const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API TODO-List MVC',
      version: '1.0.0',
      description: 'API REST complète pour gérer une TODO-list avec architecture MVC et PostgreSQL',
      contact: {
        name: 'Votre nom',
        email: 'votre.email@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur de développement'
      }
    ],
    tags: [
      {
        name: 'Tasks',
        description: 'Gestion des tâches'
      },
      {
        name: 'Statistics',
        description: 'Statistiques des tâches'
      }
    ],
    components: {
      schemas: {
        Task: {
          type: 'object',
          required: ['titre'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID auto-généré de la tâche',
              example: 1
            },
            titre: {
              type: 'string',
              description: 'Titre de la tâche (3-255 caractères)',
              example: 'Faire les courses'
            },
            description: {
              type: 'string',
              description: 'Description détaillée de la tâche',
              example: 'Acheter du pain, lait et œufs'
            },
            terminee: {
              type: 'boolean',
              description: 'Statut de la tâche',
              example: false
            },
            priorite: {
              type: 'string',
              enum: ['basse', 'moyenne', 'haute'],
              description: 'Niveau de priorité',
              example: 'haute'
            },
            date_echeance: {
              type: 'string',
              format: 'date',
              description: 'Date d\'échéance de la tâche',
              example: '2025-12-31'
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Date de création'
            },
            updated_at: {
              type: 'string',
              format: 'date-time',
              description: 'Date de dernière modification'
            }
          }
        },
        TaskInput: {
          type: 'object',
          required: ['titre'],
          properties: {
            titre: {
              type: 'string',
              minLength: 3,
              maxLength: 255,
              example: 'Faire les courses'
            },
            description: {
              type: 'string',
              example: 'Acheter du pain, lait et œufs'
            },
            priorite: {
              type: 'string',
              enum: ['basse', 'moyenne', 'haute'],
              example: 'haute'
            },
            date_echeance: {
              type: 'string',
              format: 'date',
              example: '2025-12-31'
            }
          }
        },
        Statistics: {
          type: 'object',
          properties: {
            total: {
              type: 'integer',
              example: 10
            },
            terminees: {
              type: 'integer',
              example: 4
            },
            nonTerminees: {
              type: 'integer',
              example: 6
            },
            hautePriorite: {
              type: 'integer',
              example: 3
            },
            pourcentageCompletion: {
              type: 'integer',
              example: 40
            }
          }
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object'
            },
            message: {
              type: 'string',
              example: 'Opération réussie'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              example: 'Message d\'erreur'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js'] // Chemin vers vos fichiers de routes
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;