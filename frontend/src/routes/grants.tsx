import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const grantsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/grants',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/grants')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Government Grants | Tanga Technical School'},{name:'description',content:'Government Grants for Tanga Technical School'},{property:'og:title',content:'Government Grants | Tanga Technical School'},{property:'og:description',content:'Government Grants school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="grants"/>});
