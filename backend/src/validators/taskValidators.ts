import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

const createTaskSchema = Joi.object({
    title: Joi.string().min(2).max(200).required(),
    description: Joi.string().max(2000).allow('', null).optional(),
    status: Joi.string().valid('TODO', 'IN_PROGRESS', 'REVIEW', 'DONE').default('TODO'),
    priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH', 'URGENT').default('MEDIUM'),
    projectId: Joi.string().required(),
    assigneeId: Joi.string().allow(null).optional(),
    dueDate: Joi.date().iso().allow(null).optional(),
});

const updateTaskSchema = Joi.object({
    title: Joi.string().min(2).max(200).optional(),
    description: Joi.string().max(2000).allow('', null).optional(),
    status: Joi.string().valid('TODO', 'IN_PROGRESS', 'REVIEW', 'DONE').optional(),
    priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH', 'URGENT').optional(),
    assigneeId: Joi.string().allow(null).optional(),
    dueDate: Joi.date().iso().allow(null).optional(),
});

export const validateCreateTask = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = createTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
};

export const validateUpdateTask = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = updateTaskSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
};
