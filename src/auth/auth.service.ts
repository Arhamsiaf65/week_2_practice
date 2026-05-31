import bcrypt from "bcrypt";
import {
    generateAccessToken,
    generateRefreshToken,
    generateFamilyId
} from "./token.service.js";

import {
    createUser,
    createRefreshToken,
    findRefreshToken,
    findUserByEmail,
    markTokenUsed,
    revokeFamily
} from "../db/queries.js";

import {
    hashToken
} from '../utils/hash.js'

export async function registerUser(
  email: string,
  password: string
) {

  // check existing email
  const existingUser =
    await findUserByEmail(email);

  if (existingUser) {

    throw new Error(
      "Email already exists"
    );

  }

  // hash password
  const passwordHash =
    await bcrypt.hash(password, 12);

  // create user
  const user =
    await createUser(
      email,
      passwordHash
    );

  // generate tokens
  const accessToken =
    generateAccessToken(user.id);

  const refreshToken =
    generateRefreshToken();

  const familyId =
    generateFamilyId();

  // store refresh token
  await createRefreshToken(
    hashToken(refreshToken),

    familyId,

    user.id,

    new Date(
      Date.now()
      + 7 * 24 * 60 * 60 * 1000
    )
  );

  return {
    accessToken,
    refreshToken
  };
}


export const loginUser = async (email: string, password: string) => {
    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid) {
        throw new Error("Invalid credentials");
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken();
    const familyId = generateFamilyId();

    await createRefreshToken(
        refreshToken,
        familyId,
        user.id,
        new Date(
            Date.now()
            + 7 * 24 * 60 * 60 * 1000
        )
    )


    return {
        accessToken, refreshToken
    };
}

export async function rotateRefreshToken(
  rawToken: string
) {

  const hashed =
    hashToken(rawToken);

  const stored =
    await findRefreshToken(hashed);

  if (!stored) {
    throw new Error("Invalid token");
  }

  if (
    new Date(stored.expires_at)
    < new Date()
  ) {
    throw new Error("Expired token");
  }

  // REUSE DETECTED
  if (stored.used_at) {

    await revokeFamily(
      stored.family_id
    );

    throw new Error(
      "Token reuse detected"
    );
  }

  await markTokenUsed(stored.id);

  const newAccessToken =
    generateAccessToken(
      stored.user_id
    );

  const newRefreshToken =
    generateRefreshToken();

  await createRefreshToken(
    hashToken(newRefreshToken),

    stored.family_id,

    stored.user_id,

    new Date(
      Date.now()
      + 7 * 24 * 60 * 60 * 1000
    )
  );

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  };
}