// Service Task : Contient toute la logique métier
const Task = require('../models/Task');
const { Op } = require('sequelize');

class TaskService {
  
  // Créer une nouvelle tâche
  async createTask(taskData) {
    try {
      const task = await Task.create(taskData);
      return {
        success: true,
        data: task,
        message: 'Tâche créée avec succès'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Récupérer toutes les tâches avec filtres optionnels
  async getAllTasks(filters = {}) {
    try {
      const whereClause = {};
      
      // Filtre par statut (terminée ou non)
      if (filters.terminee !== undefined) {
        whereClause.terminee = filters.terminee === 'true';
      }
      
      // Filtre par priorité
      if (filters.priorite) {
        whereClause.priorite = filters.priorite;
      }
      
      // Recherche dans le titre
      if (filters.search) {
        whereClause.titre = {
          [Op.iLike]: `%${filters.search}%`  // Recherche insensible à la casse
        };
      }
      
      const tasks = await Task.findAll({
        where: whereClause,
        order: [
          ['terminee', 'ASC'],      // Non terminées en premier
          ['priorite', 'DESC'],      // Priorité haute en premier
          ['created_at', 'DESC']     // Plus récentes en premier
        ]
      });
      
      return {
        success: true,
        data: tasks,
        count: tasks.length
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Récupérer une tâche par son ID
  async getTaskById(id) {
    try {
      const task = await Task.findByPk(id);
      
      if (!task) {
        return {
          success: false,
          error: 'Tâche non trouvée'
        };
      }
      
      return {
        success: true,
        data: task
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Mettre à jour une tâche
  async updateTask(id, updateData) {
    try {
      const task = await Task.findByPk(id);
      
      if (!task) {
        return {
          success: false,
          error: 'Tâche non trouvée'
        };
      }
      
      await task.update(updateData);
      
      return {
        success: true,
        data: task,
        message: 'Tâche mise à jour avec succès'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Marquer une tâche comme terminée
  async toggleTaskStatus(id) {
    try {
      const task = await Task.findByPk(id);
      
      if (!task) {
        return {
          success: false,
          error: 'Tâche non trouvée'
        };
      }
      
      task.terminee = !task.terminee;
      await task.save();
      
      return {
        success: true,
        data: task,
        message: `Tâche marquée comme ${task.terminee ? 'terminée' : 'non terminée'}`
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Supprimer une tâche
  async deleteTask(id) {
    try {
      const task = await Task.findByPk(id);
      
      if (!task) {
        return {
          success: false,
          error: 'Tâche non trouvée'
        };
      }
      
      await task.destroy();
      
      return {
        success: true,
        message: 'Tâche supprimée avec succès'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Obtenir des statistiques
  async getStatistics() {
    try {
      const total = await Task.count();
      const terminees = await Task.count({ where: { terminee: true } });
      const nonTerminees = await Task.count({ where: { terminee: false } });
      const hautePriorite = await Task.count({ where: { priorite: 'haute', terminee: false } });
      
      return {
        success: true,
        data: {
          total,
          terminees,
          nonTerminees,
          hautePriorite,
          pourcentageCompletion: total > 0 ? Math.round((terminees / total) * 100) : 0
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new TaskService();