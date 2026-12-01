import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Reports} from '../components/Documents';
export const reportsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/reports',errorComponent:RouteError,head:()=>({meta:[{title:'Academic Reports | Tanga Technical School'},{name:'description',content:'Academic Reports for Tanga Technical School'},{property:'og:title',content:'Academic Reports | Tanga Technical School'},{property:'og:description',content:'Academic Reports school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Reports/>});
