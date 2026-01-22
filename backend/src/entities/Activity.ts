import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from './User';
import { Project } from './Project';
import { Task } from './Task';

@Entity('activities')
export class Activity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    action: string;

    @Column({ type: 'jsonb', nullable: true })
    details?: any;

    @Column()
    userId: string;

    @Column({ nullable: true })
    projectId?: string;

    @Column({ nullable: true })
    taskId?: string;

    @CreateDateColumn()
    createdAt: Date;

    // Relations
    @ManyToOne(() => User, (user) => user.activities)
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Project, (project) => project.activities, {
        nullable: true,
    })
    @JoinColumn({ name: 'projectId' })
    project?: Project;

    @ManyToOne(() => Task, (task) => task.activities, { nullable: true })
    @JoinColumn({ name: 'taskId' })
    task?: Task;
}
