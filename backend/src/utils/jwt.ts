import jwt, { SignOptions } from "jsonwebtoken";

export interface TokenPayload { id: number; username: string; role: string; full_name: string }
const secret = () => { const value=process.env["JWT_SECRET"]; if(!value || value.length<32)throw new Error("JWT_SECRET must be configured with at least 32 characters"); return value; };

export const signToken = (p: TokenPayload) =>
  jwt.sign(p, secret(), { expiresIn: (process.env.JWT_EXPIRES_IN || "24h") as SignOptions["expiresIn"] });
export const verifyToken = (t: string) => jwt.verify(t, secret()) as TokenPayload;
