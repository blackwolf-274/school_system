import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const subjectsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/subjects',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/subjects')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Subjects | Tanga Technical School'},{name:'description',content:'Subjects for Tanga Technical School'},{property:'og:title',content:'Subjects | Tanga Technical School'},{property:'og:description',content:'Subjects school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="subjects"/>});
