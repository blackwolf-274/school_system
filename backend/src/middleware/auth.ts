import {Request,Response,NextFunction} from "express";
import {verifyToken,TokenPayload} from "../utils/jwt";
import {query} from "../config/db";
declare global {namespace Express {interface Request {user?:TokenPayload}}}
export async function authenticate(req:Request,res:Response,next:NextFunction){
 const h=req.headers.authorization;if(!h?.startsWith("Bearer "))return res.status(401).json({message:"Authentication required"});
 let token:TokenPayload;try{token=verifyToken(h.slice(7));}catch{return res.status(401).json({message:"Invalid or expired session"});}
 try{const {rows}=await query("SELECT id,username,full_name,role FROM users WHERE id=$1 AND is_active",[token.id]);if(!rows[0])return res.status(401).json({message:"Account is inactive"});req.user=rows[0];next();}catch(e){next(e);}
}
export const authorize=(...roles:string[])=>(req:Request,res:Response,next:NextFunction)=>{const role=req.user?.role;if(role==="super_admin"||(role&&roles.includes(role)))return next();res.status(403).json({message:"You do not have permission for this action"});};
