import { Pool, types } from "pg";
types.setTypeParser(1082, (v) => v); // keep DATE as YYYY-MM-DD
import dotenv from "dotenv";
dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST || process.env.PGHOST || "localhost",
  port: Number(process.env.DB_PORT || process.env.PGPORT || 5432),
  database: process.env.DB_NAME || process.env.PGDATABASE || "tanga_tech",
  user: process.env.DB_USER || process.env.PGUSER || "postgres",
  password: process.env.DB_PASSWORD || process.env.PGPASSWORD || "postgres",
});

export const query = (text: string, params: unknown[] = []) => pool.query(text, params);
