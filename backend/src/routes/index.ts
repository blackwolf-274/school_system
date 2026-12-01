import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { authRouter, usersRouter } from "../controllers/auth";
import { opsRouter } from "../controllers/operations";
import { crudRouter } from "../controllers/crud";
import { resources } from "../controllers/resources";

export const api = Router();
api.get("/health", (_req, res) => res.json({ status: "ok", school: "Tanga Technical Secondary School" }));
api.use("/auth", authRouter);
api.use(authenticate);
api.use("/users", usersRouter);
api.use("/", opsRouter);
for (const [path, cfg] of Object.entries(resources)) api.use(`/${path}`, crudRouter(cfg));
