import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { authenticate } from '../middleware/auth';
import {
    validateCreateTask,
    validateUpdateTask,
} from '../validators/taskValidators';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get tasks by project
router.get('/project/:projectId', TaskController.getByProject);

// Create task
router.post('/', validateCreateTask, TaskController.create);

// Update task
router.put('/:id', validateUpdateTask, TaskController.update);

// Delete task
router.delete('/:id', TaskController.delete);

export default router;
