import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {request,type Row} from './api';
type Auth={user:Row|null;busy:boolean;login:(u:string,p:string)=>Promise<void>;logout:()=>void;can:(roles:string[])=>boolean};
const Context=createContext<Auth|null>(null);
export function AuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<Row|null>(null),[busy,setBusy]=useState(true);const qc=useQueryClient();
 const logout=()=>{sessionStorage.removeItem('tts_session');setUser(null);qc.clear();};
 useEffect(()=>{if(!sessionStorage.getItem('tts_session')){setBusy(false);return;}request<Row>('/auth/me').then(setUser).catch(()=>sessionStorage.removeItem('tts_session')).finally(()=>setBusy(false));},[]);
 useEffect(()=>{const expire=()=>{setUser(null);qc.clear();};window.addEventListener('session-expired',expire);return()=>window.removeEventListener('session-expired',expire);},[qc]);
 async function login(username:string,password:string){const r=await request('/auth/login','POST',{username,password});sessionStorage.setItem('tts_session',r.token);qc.clear();setUser(r.user);}
 return <Context.Provider value={{user,busy,login,logout,can:roles=>!!user&&(user.role==='super_admin'||roles.includes(user.role))}}>{children}</Context.Provider>;
}
export function useAuth(){const a=useContext(Context);if(!a)throw new Error('Auth provider missing');return a;}
