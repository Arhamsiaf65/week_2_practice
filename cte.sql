with employee_ranks as (
    SELECT
        name,
        salary,
        ROW_NUMBER() OVER(ORDER BY salary DESC) AS rn
    FROM employees
)

select * from employee_ranks;