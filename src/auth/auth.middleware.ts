import type {
    Request,
    Response,
    NextFunction
} from "express";

import {
    verifyAccessToken
} from "./token.service.js";

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {

    const authHeader =
        req.headers.authorization;

    if (!authHeader) {
        return res.sendStatus(401);
    }

    const token =
        authHeader.split(" ")[1]!;

    try {

        const decoded: any =
            verifyAccessToken(token);

            
        req.user = {
            id: decoded.sub
        };

        next();

    } catch {

        return res.sendStatus(401);

    }
}