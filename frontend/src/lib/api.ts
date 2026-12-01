import {queryOptions,QueryClient} from '@tanstack/react-query';
export type Row = Record<string, any>;
export const queryClient=new QueryClient({defaultOptions:{queries:{retry:1,refetchOnWindowFocus:false}}});
export async function request<T=any>(path:string,method='GET',body?:unknown):Promise<T>{
 const token=sessionStorage.getItem('tts_session');
 const r=await fetch(`${import.meta.env.VITE_API_URL||''}/api${path}`,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(r.status===204)return undefined as T;
 const d=await r.json().catch(()=>({message:'The school server could not be reached.'}));
 if(r.status===401&&token){sessionStorage.removeItem('tts_session');window.dispatchEvent(new Event('session-expired'));}
 if(!r.ok)throw new Error(d.message||'Request failed');
 return d as T;
}
export const rowsQuery=(path:string)=>queryOptions({queryKey:[path],queryFn:()=>request<Row[]>(path),staleTime:10000});
export const date=(v:unknown)=>v?new Date(String(v)).toLocaleDateString('en-GB'):'—';
export const money=(v:unknown)=>'TZS '+Number(v||0).toLocaleString('en-GB',{maximumFractionDigits:0});
export const label=(s:string)=>s.replace(/_id$/,'').replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
