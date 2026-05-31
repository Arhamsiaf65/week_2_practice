-- CREATE TABLE accounts (
--     id SERIAL PRIMARY KEY,
--     name VARCHAR(50),
--     balance INT CHECK (balance >= 0)
-- );


-- INSERT INTO accounts (name, balance)
-- VALUES
-- ('Ali', 5000),
-- ('Ahmed', 8000),
-- ('Sara', 12000),
-- ('Ayesha', 3000);


-- SELECT * FROM accounts;


CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    department VARCHAR(50),
    salary INT
);