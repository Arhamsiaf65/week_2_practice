import { Router } from "express";
import { authLimiter } from "../middleware/authlimiter.js";
import {
  registerController,
  loginController,
  refreshController
} from "./auth.controller.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
    registerController
)

router.post(
  "/login",
  authLimiter,
  loginController
);

router.post(
  "/refresh",
  authLimiter,
  refreshController
);

export default router;