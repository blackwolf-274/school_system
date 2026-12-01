import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const staffRoute=createRoute({getParentRoute:()=>rootRoute,path:'/staff',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/staff')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Staff & Instructors | Tanga Technical School'},{name:'description',content:'Staff & Instructors for Tanga Technical School'},{property:'og:title',content:'Staff & Instructors | Tanga Technical School'},{property:'og:description',content:'Staff & Instructors school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="staff"/>});
