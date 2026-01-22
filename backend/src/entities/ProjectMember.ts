import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { Project } from './Project';
import { User } from './User';

export enum Role {
    OWNER = 'OWNER',
    MEMBER = 'MEMBER',
}

@Entity('project_members')
@Unique(['projectId', 'userId'])
export class ProjectMember {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    projectId: string;

    @Column()
    userId: string;

    @Column({
        type: 'enum',
        enum: Role,
        default: Role.MEMBER,
    })
    role: Role;

    @CreateDateColumn()
    joinedAt: Date;

    // Relations
    @ManyToOne(() => Project, (project) => project.members, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'projectId' })
    project: Project;

    @ManyToOne(() => User, (user) => user.projectMemberships, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'userId' })
    user: User;
}
