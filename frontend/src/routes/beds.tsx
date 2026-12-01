import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Beds} from '../components/Beds';
export const bedsRoute=createRoute({getParentRoute:()=>rootRoute,path:'/beds',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/beds')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Beds | Tanga Technical School'},{name:'description',content:'Beds for Tanga Technical School'},{property:'og:title',content:'Beds | Tanga Technical School'},{property:'og:description',content:'Beds school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Beds/>});
