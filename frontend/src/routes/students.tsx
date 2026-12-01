import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const studentsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/students',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/students')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Students | Tanga Technical School'},{name:'description',content:'Students for Tanga Technical School'},{property:'og:title',content:'Students | Tanga Technical School'},{property:'og:description',content:'Students school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="students"/>});
