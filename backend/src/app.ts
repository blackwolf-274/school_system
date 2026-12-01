import express from "express";
import cors from "cors";
import { api } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();
app.use(cors({ origin: (process.env.CORS_ORIGIN || "http://localhost:5173").split(","), credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use("/api", api);
app.use((_req, res) => res.status(404).json({ message: "Not found" }));
app.use(errorHandler);
