import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { Project } from './Project';
import { ProjectMember } from './ProjectMember';
import { Task } from './Task';
import { Activity } from './Activity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column()
    name: string;

    @Column()
    password: string;

    @Column({ nullable: true })
    avatar?: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Relations
    @OneToMany(() => Project, (project) => project.owner)
    ownedProjects: Project[];

    @OneToMany(() => ProjectMember, (member) => member.user)
    projectMemberships: ProjectMember[];

    @OneToMany(() => Task, (task) => task.assignee)
    assignedTasks: Task[];

    @OneToMany(() => Task, (task) => task.reporter)
    reportedTasks: Task[];

    @OneToMany(() => Activity, (activity) => activity.user)
    activities: Activity[];
}
