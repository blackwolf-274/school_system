import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const examsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/exams',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/exams')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Examinations | Tanga Technical School'},{name:'description',content:'Examinations for Tanga Technical School'},{property:'og:title',content:'Examinations | Tanga Technical School'},{property:'og:description',content:'Examinations school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="exams"/>});
