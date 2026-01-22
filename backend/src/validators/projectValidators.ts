import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

const createProjectSchema = Joi.object({
    name: Joi.string().min(2).max(200).required(),
    description: Joi.string().max(1000).allow('', null).optional(),
    memberEmails: Joi.array().items(Joi.string().email()).default([]),
});

const updateProjectSchema = Joi.object({
    name: Joi.string().min(2).max(200).optional(),
    description: Joi.string().max(1000).allow('', null).optional(),
});

export const validateCreateProject = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = createProjectSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
};

export const validateUpdateProject = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { error } = updateProjectSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details[0].message });
    }
    next();
};
