import { pool } from './src/db/index.js';


async function performTransaction() {
    const client = await pool.connect();


    try {
        await client.query('BEGIN');

        await client.query(`
    UPDATE accounts
    SET balance = balance - 1000
    WHERE id = 1
  `);

        await client.query(`
    UPDATE accounts
    SET balance = balance + 1000
    WHERE id = 2
  `);

        await client.query('COMMIT');

        console.log('Transaction successful');
    } catch (err) {

        await client.query('ROLLBACK');

        console.log('Transaction failed:', err);

    } finally {

        client.release();

    }
}


async function rollBack() {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        await client.query(`
    UPDATE accounts
    SET balance = balance - 1000
    WHERE id = 1
  `);

        await client.query('SAVEPOINT deduct_done');

        await client.query(`
    UPDATE accounts
    SET balance = +5000
    WHERE id = 2
  `);

        await client.query('COMMIT');

    } catch (err) {

        await client.query('ROLLBACK TO deduct_done');

        await client.query('COMMIT');

        console.log(err);

    } finally {

        client.release();

    }
}

// performTransaction();
rollBack();