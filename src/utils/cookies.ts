import type { Response } from "express";

const REFRESH_TOKEN_MAX_AGE =
  7 * 24 * 60 * 60 * 1000;

export function setRefreshCookie(
  res: Response,
  token: string
) {

  res.cookie("refreshToken", token, {
    httpOnly: true,

    secure: false,

    sameSite: "lax",

    path: "/auth/refresh",

    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
}