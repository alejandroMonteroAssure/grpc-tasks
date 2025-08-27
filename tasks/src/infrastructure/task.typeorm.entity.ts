import {Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

@Entity({name: 'tasks'})
export class TaskOrmEntity{
    @PrimaryGeneratedColumn({name: 'task_id'})
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column({default: false})
    completed: boolean;

    @Column({name: 'created_by'})
    createdBy: number;

}