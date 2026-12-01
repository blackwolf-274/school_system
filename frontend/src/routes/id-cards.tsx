import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {IDCards} from '../components/Documents';
export const idcardsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/id-cards',errorComponent:RouteError,head:()=>({meta:[{title:'Student ID Cards | Tanga Technical School'},{name:'description',content:'Student ID Cards for Tanga Technical School'},{property:'og:title',content:'Student ID Cards | Tanga Technical School'},{property:'og:description',content:'Student ID Cards school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <IDCards/>});
