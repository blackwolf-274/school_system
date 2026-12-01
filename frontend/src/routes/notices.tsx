import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const noticesRoute=createRoute({getParentRoute:()=>rootRoute,path:'/notices',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/notices')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Notice Board | Tanga Technical School'},{name:'description',content:'Notice Board for Tanga Technical School'},{property:'og:title',content:'Notice Board | Tanga Technical School'},{property:'og:description',content:'Notice Board school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="notices"/>});
