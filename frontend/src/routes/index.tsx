import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Dashboard,dashboardQuery} from '../components/Dashboard';
export const indexRoute=createRoute({getParentRoute:()=>rootRoute,path:'/',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(dashboardQuery):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'School Overview | Tanga Technical School'},{name:'description',content:'School Overview for Tanga Technical School'},{property:'og:title',content:'School Overview | Tanga Technical School'},{property:'og:description',content:'School Overview school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Dashboard/>});
