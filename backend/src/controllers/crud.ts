import { Router } from "express";
import { query } from "../config/db";
import { authorize } from "../middleware/auth";
import { wrap, HttpError } from "../middleware/errorHandler";

export interface ResourceConfig {
  table: string;
  columns: string[];          // writable columns (whitelist)
  select?: string;            // custom SELECT ... FROM ... (alias main table as t)
  search?: string[];          // columns searched by ?q=
  filters?: string[];         // exact-match ?column=value filters
  orderBy?: string;
  writeRoles: string[];
}

/** Builds list/get/create/update/delete endpoints for a whitelisted table. */
export function crudRouter(cfg: ResourceConfig) {
  const r = Router();
  const base = cfg.select || `SELECT t.* FROM ${cfg.table} t`;
  const clean = (body: Record<string, unknown>) => {
    const data: Record<string, unknown> = {};
    if (!body || typeof body!=="object" || Array.isArray(body))throw new HttpError(400,"Object body required");
    for (const c of cfg.columns) if (c in body) data[c] = body[c] === "" ? null : body[c];
    return data;
  };

  r.get("/", wrap(async (req, res) => {
    const where: string[] = []; const params: unknown[] = [];
    const q = String(req.query.q || "").trim();
    if (q && cfg.search?.length) {
      params.push(`%${q}%`);
      where.push("(" + cfg.search.map((c) => `${c}::text ILIKE $${params.length}`).join(" OR ") + ")");
    }
    for (const f of cfg.filters || []) {
      const v = req.query[f];
      if (v !== undefined && v !== "") { params.push(v); where.push(`t.${f} = $${params.length}`); }
    }
    const sql = `${base} ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY ${cfg.orderBy || "t.id DESC"}`;
    res.json((await query(sql, params)).rows);
  }));

  r.get("/:id", wrap(async (req, res) => {
    const { rows } = await query(`${base} WHERE t.id = $1`, [req.params.id]);
    if (!rows[0]) throw new HttpError(404, "Record not found");
    res.json(rows[0]);
  }));

  r.post("/", authorize(...cfg.writeRoles), wrap(async (req, res) => {
    const data = clean(req.body);
    const keys = Object.keys(data);
    if (!keys.length) throw new HttpError(400, "No data provided");
    const { rows } = await query(
      `INSERT INTO ${cfg.table} (${keys.join(",")}) VALUES (${keys.map((_, i) => "$" + (i + 1)).join(",")}) RETURNING *`,
      Object.values(data));
    res.status(201).json(rows[0]);
  }));

  r.put("/:id", authorize(...cfg.writeRoles), wrap(async (req, res) => {
    const data = clean(req.body);
    const keys = Object.keys(data);
    if (!keys.length) throw new HttpError(400, "No data provided");
    const { rows } = await query(
      `UPDATE ${cfg.table} SET ${keys.map((k, i) => `${k}=$${i + 1}`).join(",")} WHERE id=$${keys.length + 1} RETURNING *`,
      [...Object.values(data), req.params.id]);
    if (!rows[0]) throw new HttpError(404, "Record not found");
    res.json(rows[0]);
  }));

  r.delete("/:id", authorize(...cfg.writeRoles), wrap(async (req, res) => {
    const { rowCount } = await query(`DELETE FROM ${cfg.table} WHERE id=$1`, [req.params.id]);
    if (!rowCount) throw new HttpError(404, "Record not found");
    res.status(204).end();
  }));
  return r;
}
