-- INSERT INTO employees (name, department, salary)
-- VALUES
-- ('Ali', 'IT', 90000),
-- ('Ahmed', 'IT', 70000),
-- ('Sara', 'HR', 60000),
-- ('Ayesha', 'HR', 60000),
-- ('Bilal', 'Sales', 50000),
-- ('Usman', 'Sales', 45000),
-- ('Zara', 'IT', 70000);

select * from employees;

-- select name, department, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) as row_num
-- from employees;

-- SELECT
--     name,
--     department,
--     salary,
--     ROW_NUMBER() OVER(
--         PARTITION BY department
--         ORDER BY salary DESC
--     ) AS dept_rank
-- FROM employees;


-- SELECT
--     name,
--     salary,
--     RANK() OVER(
--         ORDER BY salary DESC
--     ) AS salary_rank
-- FROM employees;

-- SELECT
--     name,
--     salary,
--     DENSE_RANK() OVER(
--         ORDER BY salary DESC
--     ) AS dense_rank
-- FROM employees;


-- SELECT
--     name,
--     salary,
--     LAG(salary) OVER(
--         ORDER BY salary
--     ) AS previous_salary
-- FROM employees;


-- SELECT
--     name,
--     salary,
--     LEAD(salary) OVER(
--         ORDER BY salary
--     ) AS next_salary
-- FROM employees;


-- SELECT
--     name,
--     salary,
--     SUM(salary) OVER(
--         ORDER BY salary
--     ) AS running_total
-- FROM employees;


-- SELECT
--     name,
--     department,
--     salary,
--     SUM(salary) OVER(
--         PARTITION BY department
--         ORDER BY salary
--     ) AS dept_running_total
-- FROM employees;


-- SELECT *
-- FROM (
--     SELECT
--         name,
--         department,
--         salary,
--         ROW_NUMBER() OVER(
--             PARTITION BY department
--             ORDER BY salary DESC
--         ) AS rn
--     FROM employees
-- ) t
-- WHERE rn = 1;


SELECT
    name,
    salary,
    ROW_NUMBER() OVER()
FROM employees;