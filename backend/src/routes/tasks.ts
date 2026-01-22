import express from 'express';
import { authenticate } from '../middleware/auth';
import { TaskService } from '../services/taskService';
import { validateCreateTask, validateUpdateTask } from '../validators/taskValidators';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get tasks by project
router.get('/project/:projectId', async (req, res) => {
    try {
        const tasks = await TaskService.getTasksByProject(
            req.params.projectId,
            req.user!.id
        );
        res.json(tasks);
    } catch (error: any) {
        const status = error.message.includes('not found') ? 404 : 403;
        res.status(status).json({ error: error.message });
    }
});

// Create task
router.post('/', validateCreateTask, async (req, res) => {
    try {
        const task = await TaskService.createTask(req.user!.id, req.body);
        res.status(201).json(task);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

// Update task
router.put('/:id', validateUpdateTask, async (req, res) => {
    try {
        const task = await TaskService.updateTask(
            String(req.params.id),
            req.user!.id,
            req.body
        );
        res.json(task);
    } catch (error: any) {
        const status = error.message.includes('not found') ? 404 : 403;
        res.status(status).json({ error: error.message });
    }
});

// Delete task
router.delete('/:id', async (req, res) => {
    try {
        const result = await TaskService.deleteTask(String(req.params.id), req.user!.id);
        res.json(result);
    } catch (error: any) {
        const status = error.message.includes('not found') ? 404 : 403;
        res.status(status).json({ error: error.message });
    }
});

export default router;
