CREATE TABLE users (
    id serial primary key,
    name varchar(100) not null,
    email varchar(100) not null,
    password varchar(100) not null, 
    city varchar(100) not null,
    created_at timestamp default current_timestamp
)

Create table orders(
    id serial primary key,
    user_id int not null,
    amount int not null,
    foreign key (user_id) references users(id),
    created_at timestamp default current_timestamp
)