import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const roomsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/rooms',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/rooms')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Hostel Rooms | Tanga Technical School'},{name:'description',content:'Hostel Rooms for Tanga Technical School'},{property:'og:title',content:'Hostel Rooms | Tanga Technical School'},{property:'og:description',content:'Hostel Rooms school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="rooms"/>});
