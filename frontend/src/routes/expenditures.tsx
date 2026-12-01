import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const expendituresRoute=createRoute({getParentRoute:()=>rootRoute,path:'/expenditures',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/expenditures')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Expenditures | Tanga Technical School'},{name:'description',content:'Expenditures for Tanga Technical School'},{property:'og:title',content:'Expenditures | Tanga Technical School'},{property:'og:description',content:'Expenditures school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="expenditures"/>});
