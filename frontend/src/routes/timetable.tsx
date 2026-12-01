import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const timetableRoute=createRoute({getParentRoute:()=>rootRoute,path:'/timetable',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/timetable')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Timetable | Tanga Technical School'},{name:'description',content:'Timetable for Tanga Technical School'},{property:'og:title',content:'Timetable | Tanga Technical School'},{property:'og:description',content:'Timetable school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="timetable"/>});
