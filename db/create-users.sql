-- Active: 1756138012496@@127.0.0.1@5432@msdb2
create table users (
    user_id serial PRIMARY key,
    username varchar(255) not null,
    email varchar(255) not null,
    created_at timestamp default now()
);