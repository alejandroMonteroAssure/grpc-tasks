import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity({name: 'users'})
export class UserOrmEntity {
    @PrimaryGeneratedColumn({ name: 'user_id' })
    id: number;

    @Column()
    username: string;

    @Column()
    email: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}