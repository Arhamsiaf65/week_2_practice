import express from "express";
import helmet from 'helmet';
import cookieParser from "cookie-parser";
import authRoutes from "./auth/auth.routes.js";
import { setupSecurity } from "./middleware/security.js";

const app = express();

app.use(express.json());
setupSecurity(app);
app.use(cookieParser());

app.use("/auth", authRoutes);




export default app;