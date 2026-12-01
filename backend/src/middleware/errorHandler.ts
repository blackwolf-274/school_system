import { Request, Response, NextFunction } from "express";

export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) return res.status(err.status).json({ message: err.message });
  if(err?.code==="23502")return res.status(400).json({message:"Required field missing: "+err.column});
  // PostgreSQL constraint errors -> readable 400s
  if (err?.code === "23505") return res.status(400).json({ message: "A record with this value already exists" });
  if (err?.code === "23503") return res.status(400).json({ message: "This record is linked to other records" });
  if (err?.code === "23514" || err?.code === "22P02" || err?.code === "22007") return res.status(400).json({ message: "Invalid value: " + (err.detail || err.message) });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
}

export const wrap = (fn: (req: Request, res: Response) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => { fn(req, res).catch(next); };
