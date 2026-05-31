import {pool} from './index.js';


export async function findUserByEmail(email: string) {
    const result = await pool.query(
        `
     SELECT * 
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0];
}

export async function createUser(
    email: string,
    passwordHash: string
){
    const result = await pool.query(
    `
    INSERT INTO users
    (
      email,
      password_hash
    )
    VALUES ($1, $2)
    RETURNING *
    `,
    [email, passwordHash]
  );

  return result.rows[0];
}

export async function findUserById(
  userId: string
) {

  const result = await pool.query(
    `
    SELECT *
    FROM users
    WHERE id = $1
    `,
    [userId]
  );

  return result.rows[0];
}

export async function createRefreshToken(
  tokenHash: string,
  familyId: string,
  userId: string,
  expiresAt: Date
) {

  await pool.query(
    `
    INSERT INTO refresh_tokens
    (
      token_hash,
      family_id,
      user_id,
      expires_at
    )
    VALUES ($1, $2, $3, $4)
    `,
    [
      tokenHash,
      familyId,
      userId,
      expiresAt
    ]
  );
}

export async function findRefreshToken(
  tokenHash: string
) {

  const result = await pool.query(
    `
    SELECT *
    FROM refresh_tokens
    WHERE token_hash = $1
    `,
    [tokenHash]
  );

  return result.rows[0];
}

export async function markTokenUsed(id: string) {

  await pool.query(
    `
    UPDATE refresh_tokens
    SET used_at = NOW()
    WHERE id = $1
    `,
    [id]
  );
}

export async function revokeFamily(
  familyId: string
) {

  await pool.query(
    `
    DELETE FROM refresh_tokens
    WHERE family_id = $1
    `,
    [familyId]
  );
}