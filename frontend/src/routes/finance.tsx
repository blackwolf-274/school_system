import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Finance,financeQuery} from '../components/Finance';
export const financeRoute=createRoute({getParentRoute:()=>rootRoute,path:'/finance',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(financeQuery):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Finance | Tanga Technical School'},{name:'description',content:'Finance for Tanga Technical School'},{property:'og:title',content:'Finance | Tanga Technical School'},{property:'og:description',content:'Finance school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Finance/>});
