import dotenv from "dotenv";
dotenv.config();
import { app } from "./app";
import { pool } from "./config/db";

const port = Number(process.env.PORT || 5000);
pool.query("SELECT 1")
  .then(() => console.log("Connected to PostgreSQL"))
  .catch((e) => console.error("PostgreSQL connection failed:", e.message));
app.listen(port, () => console.log(`Tanga Tech API running on http://localhost:${port}/api`));
