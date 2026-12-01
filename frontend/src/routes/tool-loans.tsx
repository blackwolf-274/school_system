import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Loans} from '../components/Loans';
export const toolloansRoute=createRoute({getParentRoute:()=>rootRoute,path:'/tool-loans',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/tool-loans')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Tool Loans | Tanga Technical School'},{name:'description',content:'Tool Loans for Tanga Technical School'},{property:'og:title',content:'Tool Loans | Tanga Technical School'},{property:'og:description',content:'Tool Loans school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Loans tools={true}/>});
