import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {Loans} from '../components/Loans';
export const bookloansRoute=createRoute({getParentRoute:()=>rootRoute,path:'/book-loans',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/book-loans')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Book Loans | Tanga Technical School'},{name:'description',content:'Book Loans for Tanga Technical School'},{property:'og:title',content:'Book Loans | Tanga Technical School'},{property:'og:description',content:'Book Loans school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Loans tools={false}/>});
