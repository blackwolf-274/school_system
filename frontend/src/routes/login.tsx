import {createRoute,Navigate} from '@tanstack/react-router';
import {rootRoute} from './__root';
export const loginRoute=createRoute({getParentRoute:()=>rootRoute,path:'/login',head:()=>({meta:[{title:'Staff Sign In | Tanga Technical School'},{name:'description',content:'Staff access to Tanga Technical School.'},{property:'og:title',content:'Tanga Technical School staff access'},{property:'og:description',content:'School management sign in'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Navigate to="/"/>});
