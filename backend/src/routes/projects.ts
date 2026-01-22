import { Router } from 'express';
import { ProjectController } from '../controllers/ProjectController';
import { authenticate } from '../middleware/auth';
import {
  validateCreateProject,
  validateUpdateProject,
} from '../validators/projectValidators';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get user's projects
router.get('/', ProjectController.getAll);

// Get project by ID
router.get('/:id', ProjectController.getById);

// Create project
router.post('/', validateCreateProject, ProjectController.create);

// Update project
router.put('/:id', validateUpdateProject, ProjectController.update);

// Delete project
router.delete('/:id', ProjectController.delete);

export default router;
