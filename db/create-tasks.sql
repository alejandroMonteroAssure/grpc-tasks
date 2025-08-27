-- Active: 1756138012496@@127.0.0.1@5432@msdb1
create table tasks (
    task_id serial primary key,
    title varchar(255) not null,
    description text,
    completed boolean,
    created_by int not null
);