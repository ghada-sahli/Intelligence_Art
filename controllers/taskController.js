// Contrôleur Task : Gère les requêtes HTTP
const taskService = require('../services/taskService');

class TaskController {
  
  // CREATE - Créer une nouvelle tâche
  async create(req, res) {
    try {
      const result = await taskService.createTask(req.body);
      
      if (!result.success) {
        return res.status(400).json({
          error: result.error
        });
      }
      
      return res.status(201).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // READ - Récupérer toutes les tâches
  async getAll(req, res) {
    try {
      const filters = {
        terminee: req.query.terminee,
        priorite: req.query.priorite,
        search: req.query.search
      };
      
      const result = await taskService.getAllTasks(filters);
      
      if (!result.success) {
        return res.status(400).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // READ - Récupérer une tâche par ID
  async getById(req, res) {
    try {
      const result = await taskService.getTaskById(req.params.id);
      
      if (!result.success) {
        return res.status(404).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // UPDATE - Mettre à jour une tâche
  async update(req, res) {
    try {
      const result = await taskService.updateTask(req.params.id, req.body);
      
      if (!result.success) {
        return res.status(404).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // UPDATE - Basculer le statut d'une tâche
  async toggleStatus(req, res) {
    try {
      const result = await taskService.toggleTaskStatus(req.params.id);
      
      if (!result.success) {
        return res.status(404).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // DELETE - Supprimer une tâche
  async delete(req, res) {
    try {
      const result = await taskService.deleteTask(req.params.id);
      
      if (!result.success) {
        return res.status(404).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
  
  // Obtenir les statistiques
  async getStats(req, res) {
    try {
      const result = await taskService.getStatistics();
      
      if (!result.success) {
        return res.status(400).json({
          error: result.error
        });
      }
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        error: 'Erreur serveur',
        details: error.message
      });
    }
  }
}

module.exports = new TaskController();