import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { User } from './User';
import { ProjectMember } from './ProjectMember';
import { Task } from './Task';
import { Activity } from './Activity';

@Entity('projects')
export class Project {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    description?: string;

    @Column()
    ownerId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Relations
    @ManyToOne(() => User, (user) => user.ownedProjects)
    @JoinColumn({ name: 'ownerId' })
    owner: User;

    @OneToMany(() => ProjectMember, (member) => member.project)
    members: ProjectMember[];

    @OneToMany(() => Task, (task) => task.project)
    tasks: Task[];

    @OneToMany(() => Activity, (activity) => activity.project)
    activities: Activity[];
}
