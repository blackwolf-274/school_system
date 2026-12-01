import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const hostelsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/hostels',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/hostels')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Boarding Halls | Tanga Technical School'},{name:'description',content:'Boarding Halls for Tanga Technical School'},{property:'og:title',content:'Boarding Halls | Tanga Technical School'},{property:'og:description',content:'Boarding Halls school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="hostels"/>});
