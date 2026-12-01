import { Router } from "express";
import { query } from "../config/db";
import { authenticate, authorize } from "../middleware/auth";
import { wrap, HttpError } from "../middleware/errorHandler";
import { comparePassword, hashPassword } from "../utils/password";
import { signToken } from "../utils/jwt";

export const authRouter = Router();

authRouter.post("/login", wrap(async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) throw new HttpError(400, "Username and password are required");
  const { rows } = await query("SELECT * FROM users WHERE username=$1 AND is_active", [String(username).toLowerCase()]);
  const u = rows[0];
  if (!u || !(await comparePassword(password, u.password_hash))) throw new HttpError(401, "Wrong username or password");
  const user = { id: u.id, username: u.username, role: u.role, full_name: u.full_name };
  res.json({ token: signToken(user), user: { ...user, department: u.department } });
}));

authRouter.get("/me", authenticate, wrap(async (req, res) => {
  const { rows } = await query("SELECT id, username, full_name, role, department FROM users WHERE id=$1", [req.user?.id]);
  res.json(rows[0]);
}));

authRouter.post("/change-password", authenticate, wrap(async (req, res) => {
  const { current_password, new_password } = req.body || {};
  if (!new_password || String(new_password).length < 8) throw new HttpError(400, "New password must be at least 8 characters");
  const { rows } = await query("SELECT password_hash FROM users WHERE id=$1", [req.user?.id]);
  if (!rows[0] || !(await comparePassword(current_password || "", rows[0].password_hash))) throw new HttpError(400, "Current password is wrong");
  await query("UPDATE users SET password_hash=$1 WHERE id=$2", [await hashPassword(new_password), req.user?.id]);
  res.json({ message: "Password updated" });
}));

/* System user management (super admin only) */
export const usersRouter = Router();
usersRouter.use(authorize());
usersRouter.get("/", wrap(async (_req, res) => {
  res.json((await query("SELECT id, username, full_name, role, department, is_active, created_at FROM users ORDER BY id")).rows);
}));
usersRouter.post("/", wrap(async (req, res) => {
  const { username, password, full_name, role, department } = req.body || {};
  if (!username || !password || !full_name || !role) throw new HttpError(400, "Username, password, full name and role are required");
  if (String(password).length < 8) throw new HttpError(400,"Password must be at least 8 characters");
  const { rows } = await query(
    "INSERT INTO users (username,password_hash,full_name,role,department) VALUES ($1,$2,$3,$4,$5) RETURNING id, username, full_name, role, department, is_active",
    [String(username).toLowerCase(), await hashPassword(password), full_name, role, department || null]);
  res.status(201).json(rows[0]);
}));
usersRouter.put("/:id", wrap(async (req, res) => {
  const { full_name, role, department, is_active, password } = req.body || {};
  if (password && String(password).length < 8) throw new HttpError(400,"Password must be at least 8 characters");
  if(Number(req.params.id)===req.user?.id && (is_active===false || (role && role!=="super_admin")))throw new HttpError(400,"You cannot disable or demote your own account");
  const { rows } = await query(
    `UPDATE users SET full_name=COALESCE($1,full_name), role=COALESCE($2,role), department=COALESCE($3,department), is_active=COALESCE($4,is_active)
     WHERE id=$5 RETURNING id, username, full_name, role, department, is_active`,
    [full_name ?? null, role ?? null, department ?? null, is_active ?? null, req.params.id]);
  if (!rows[0]) throw new HttpError(404, "User not found");
  if (password) await query("UPDATE users SET password_hash=$1 WHERE id=$2", [await hashPassword(password), req.params.id]);
  res.json(rows[0]);
}));
usersRouter.delete("/:id", wrap(async (req, res) => {
  if (Number(req.params.id) === req.user?.id) throw new HttpError(400, "You cannot delete your own account");
  await query("DELETE FROM users WHERE id=$1", [req.params.id]);
  res.status(204).end();
}));
