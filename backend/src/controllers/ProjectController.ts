import { Request, Response, NextFunction } from 'express';
import { ProjectService } from '../services/projectService';

export class ProjectController {
    // Get all projects for the authenticated user
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const projects = await ProjectService.getUserProjects(req.user!.id);
            res.json(projects);
        } catch (error) {
            next(error);
        }
    }

    // Get a single project by ID
    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await ProjectService.getProjectById(
                String(req.params.id),
                req.user!.id
            );
            res.json(project);
        } catch (error) {
            next(error);
        }
    }

    // Create a new project
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await ProjectService.createProject(
                req.user!.id,
                req.body
            );
            res.status(201).json(project);
        } catch (error) {
            next(error);
        }
    }

    // Update an existing project
    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await ProjectService.updateProject(
                String(req.params.id),
                req.user!.id,
                req.body
            );
            res.json(project);
        } catch (error) {
            next(error);
        }
    }

    // Delete a project
    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await ProjectService.deleteProject(
                String(req.params.id),
                req.user!.id
            );
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
}
