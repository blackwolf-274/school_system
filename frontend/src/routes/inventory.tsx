import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const inventoryRoute=createRoute({getParentRoute:()=>rootRoute,path:'/inventory',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/inventory')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Workshop Inventory | Tanga Technical School'},{name:'description',content:'Workshop Inventory for Tanga Technical School'},{property:'og:title',content:'Workshop Inventory | Tanga Technical School'},{property:'og:description',content:'Workshop Inventory school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="inventory"/>});
