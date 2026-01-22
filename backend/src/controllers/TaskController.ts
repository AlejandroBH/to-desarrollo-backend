import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';

export class TaskController {
    // Get all tasks for a project
    static async getByProject(req: Request, res: Response, next: NextFunction) {
        try {
            const tasks = await TaskService.getTasksByProject(
                String(req.params.projectId),
                req.user!.id
            );
            res.json(tasks);
        } catch (error) {
            next(error);
        }
    }

    // Create a new task
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const task = await TaskService.createTask(req.user!.id, req.body);
            res.status(201).json(task);
        } catch (error) {
            next(error);
        }
    }

    // Update an existing task
    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const task = await TaskService.updateTask(
                String(req.params.id),
                req.user!.id,
                req.body
            );
            res.json(task);
        } catch (error) {
            next(error);
        }
    }

    // Delete a task
    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await TaskService.deleteTask(
                String(req.params.id),
                req.user!.id
            );
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
}
