import {
    registerUser, loginUser, rotateRefreshToken
} from "./auth.service.js";

import type { Request, Response } from "express";

import { setRefreshCookie } from "../utils/cookies.js";


export async function  registerController(
  req: Request,
  res: Response
) {

  try {

    const { email, password } =
      req.body;


      console.log("type of pass", typeof password);
      

    // basic validation
    if (!email || !password) {

      return res.status(400).json({
        message: "Missing fields"
      });

    }

    if (password.length < 6) {

      return res.status(400).json({
        message:
          "Password too short"
      });

    }

    const tokens =
      await registerUser(
        email,
        password 
      );

    setRefreshCookie(
      res,
      tokens.refreshToken
    );

    return res.status(201).json({
      accessToken:
        tokens.accessToken
    });

  } catch (err) {
    console.log("error", err);
    
    return res.status(400).json({
      message: (err as Error).message
    });

  }
}

export async function loginController(
  req: Request,
  res: Response
) {

  try {

    const { email, password } =
      req.body;

    const tokens =
      await loginUser(
        email,
        password
      );

    setRefreshCookie(
      res,
      tokens.refreshToken
    );

    return res.json({
      accessToken:
        tokens.accessToken
    });

  } catch {

    return res.status(401).json({
      message: "Invalid credentials"
    });

  }
}

export async function refreshController(
  req: Request,
  res: Response
) {

  try {

    const token =
      req.cookies.refreshToken;

    if (!token) {

      return res.sendStatus(401);

    }

    const tokens =
      await rotateRefreshToken(
        token
      );

    setRefreshCookie(
      res,
      tokens.refreshToken
    );

    return res.json({
      accessToken:
        tokens.accessToken
    });

  } catch (err) {

    return res.status(401).json({
      message: (err as Error).message
    });

  }
}