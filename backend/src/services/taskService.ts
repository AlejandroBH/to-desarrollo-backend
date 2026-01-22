import { AppDataSource } from '../config/data-source';
import { Task } from '../entities/Task';
import { Project } from '../entities/Project';

const taskRepository = AppDataSource.getRepository(Task);
const projectRepository = AppDataSource.getRepository(Project);

export class TaskService {
    static async createTask(
        userId: string,
        taskData: {
            title: string;
            description?: string;
            status?: string;
            priority?: string;
            projectId: string;
            assigneeId?: string;
            dueDate?: Date;
        },
    ) {
        const { projectId, assigneeId, ...data } = taskData;

        // Verify user has access to project
        const project = await projectRepository
            .createQueryBuilder('project')
            .leftJoinAndSelect('project.members', 'members')
            .where('project.id = :projectId', { projectId })
            .andWhere(
                '(project.ownerId = :userId OR members.userId = :userId)',
                { userId },
            )
            .getOne();

        if (!project) {
            throw new Error('Project not found or access denied');
        }

        const task = taskRepository.create({
            ...(data as any),
            projectId,
            assigneeId: assigneeId || undefined,
            reporterId: userId,
        });

        const savedTask = (await taskRepository.save(task)) as unknown as Task;

        return await taskRepository.findOne({
            where: { id: savedTask.id },
            relations: ['assignee', 'reporter'],
        });
    }

    static async getTasksByProject(projectId: string, userId: string) {
        // Verify access
        const project = await projectRepository
            .createQueryBuilder('project')
            .leftJoinAndSelect('project.members', 'members')
            .where('project.id = :projectId', { projectId })
            .andWhere(
                '(project.ownerId = :userId OR members.userId = :userId)',
                { userId },
            )
            .getOne();

        if (!project) {
            throw new Error('Project not found or access denied');
        }

        return await taskRepository.find({
            where: { projectId },
            relations: ['assignee', 'reporter'],
            order: { updatedAt: 'DESC' },
        });
    }

    static async updateTask(
        taskId: string,
        userId: string,
        updates: {
            title?: string;
            description?: string;
            status?: string;
            priority?: string;
            assigneeId?: string;
            dueDate?: Date;
        },
    ) {
        // Verify access
        const task = await taskRepository
            .createQueryBuilder('task')
            .leftJoinAndSelect('task.project', 'project')
            .leftJoinAndSelect('project.members', 'members')
            .where('task.id = :taskId', { taskId })
            .andWhere(
                '(project.ownerId = :userId OR members.userId = :userId)',
                { userId },
            )
            .getOne();

        if (!task) {
            throw new Error('Task not found or access denied');
        }

        Object.assign(task, updates);
        await taskRepository.save(task);

        return await taskRepository.findOne({
            where: { id: taskId },
            relations: ['assignee', 'reporter'],
        });
    }

    static async deleteTask(taskId: string, userId: string) {
        // Verify access
        const task = await taskRepository
            .createQueryBuilder('task')
            .leftJoinAndSelect('task.project', 'project')
            .leftJoinAndSelect('project.members', 'members')
            .where('task.id = :taskId', { taskId })
            .andWhere(
                '(project.ownerId = :userId OR members.userId = :userId)',
                { userId },
            )
            .getOne();

        if (!task) {
            throw new Error('Task not found or access denied');
        }

        await taskRepository.remove(task);

        return { message: 'Task deleted successfully' };
    }
}
