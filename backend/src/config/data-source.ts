import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from './environment';
import { User } from '../entities/User';
import { Project } from '../entities/Project';
import { ProjectMember } from '../entities/ProjectMember';
import { Task } from '../entities/Task';
import { Activity } from '../entities/Activity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    url: config.databaseUrl,
    synchronize: config.nodeEnv === 'development', // Solo en desarrollo
    logging: config.nodeEnv === 'development',
    entities: [User, Project, ProjectMember, Task, Activity],
    migrations: [],
    subscribers: [],
});

// Inicializar conexión
export const initializeDatabase = async () => {
    try {
        await AppDataSource.initialize();
        console.log('✅ Database connected successfully');
    } catch (error) {
        console.error('❌ Error connecting to database:', error);
        throw error;
    }
};
