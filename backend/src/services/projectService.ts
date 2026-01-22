import { AppDataSource } from '../config/data-source';
import { Project } from '../entities/Project';
import { ProjectMember, Role } from '../entities/ProjectMember';
import { User } from '../entities/User';
import { In } from 'typeorm';

const projectRepository = AppDataSource.getRepository(Project);
const projectMemberRepository = AppDataSource.getRepository(ProjectMember);
const userRepository = AppDataSource.getRepository(User);

export class ProjectService {
  static async createProject(
    ownerId: string,
    projectData: {
      name: string;
      description?: string;
      memberEmails?: string[];
    },
  ) {
    const { name, description, memberEmails = [] } = projectData;

    // Create project
    const project = projectRepository.create({
      name,
      description,
      ownerId,
    });

    await projectRepository.save(project);

    // Find users by emails and add as members
    if (memberEmails.length > 0) {
      const members = await userRepository.find({
        where: { email: In(memberEmails) },
        select: ['id', 'email'],
      });

      const projectMembers = members.map((user) =>
        projectMemberRepository.create({
          projectId: project.id,
          userId: user.id,
          role: Role.MEMBER,
        }),
      );

      await projectMemberRepository.save(projectMembers);
    }

    // Return project with relations
    return await projectRepository.findOne({
      where: { id: project.id },
      relations: ['owner', 'members', 'members.user'],
    });
  }

  static async getUserProjects(userId: string) {
    const projects = await projectRepository
      .createQueryBuilder('project')
      .leftJoinAndSelect('project.owner', 'owner')
      .leftJoinAndSelect('project.members', 'members')
      .leftJoinAndSelect('members.user', 'user')
      .leftJoinAndSelect('project.tasks', 'tasks')
      .where('project.ownerId = :userId', { userId })
      .orWhere('members.userId = :userId', { userId })
      .getMany();

    return projects;
  }

  static async getProjectById(projectId: string, userId: string) {
    const project = await projectRepository
      .createQueryBuilder('project')
      .leftJoinAndSelect('project.owner', 'owner')
      .leftJoinAndSelect('project.members', 'members')
      .leftJoinAndSelect('members.user', 'user')
      .leftJoinAndSelect('project.tasks', 'tasks')
      .where('project.id = :projectId', { projectId })
      .andWhere(
        '(project.ownerId = :userId OR members.userId = :userId)',
        { userId },
      )
      .getOne();

    if (!project) {
      throw new Error('Project not found or access denied');
    }

    return project;
  }

  static async updateProject(
    projectId: string,
    userId: string,
    updates: {
      name?: string;
      description?: string;
    },
  ) {
    const project = await projectRepository.findOne({
      where: { id: projectId, ownerId: userId },
    });

    if (!project) {
      throw new Error('Project not found or access denied');
    }

    Object.assign(project, updates);
    await projectRepository.save(project);

    return await projectRepository.findOne({
      where: { id: projectId },
      relations: ['owner', 'members', 'members.user'],
    });
  }

  static async deleteProject(projectId: string, userId: string) {
    const project = await projectRepository.findOne({
      where: { id: projectId, ownerId: userId },
    });

    if (!project) {
      throw new Error('Project not found or access denied');
    }

    await projectRepository.remove(project);

    return { message: 'Project deleted successfully' };
  }
}
