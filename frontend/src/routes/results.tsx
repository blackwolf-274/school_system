import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const resultsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/results',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/results')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Marks Register | Tanga Technical School'},{name:'description',content:'Marks Register for Tanga Technical School'},{property:'og:title',content:'Marks Register | Tanga Technical School'},{property:'og:description',content:'Marks Register school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="results"/>});
