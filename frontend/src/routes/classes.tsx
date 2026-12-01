import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const classesRoute=createRoute({getParentRoute:()=>rootRoute,path:'/classes',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/classes')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Classes | Tanga Technical School'},{name:'description',content:'Classes for Tanga Technical School'},{property:'og:title',content:'Classes | Tanga Technical School'},{property:'og:description',content:'Classes school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="classes"/>});
