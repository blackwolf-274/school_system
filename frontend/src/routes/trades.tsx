import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const tradesRoute=createRoute({getParentRoute:()=>rootRoute,path:'/trades',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/trades')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Technical Trades | Tanga Technical School'},{name:'description',content:'Technical Trades for Tanga Technical School'},{property:'og:title',content:'Technical Trades | Tanga Technical School'},{property:'og:description',content:'Technical Trades school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="trades"/>});
