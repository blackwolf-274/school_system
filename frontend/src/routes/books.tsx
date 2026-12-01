import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const booksRoute=createRoute({getParentRoute:()=>rootRoute,path:'/books',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/books')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Library Catalogue | Tanga Technical School'},{name:'description',content:'Library Catalogue for Tanga Technical School'},{property:'og:title',content:'Library Catalogue | Tanga Technical School'},{property:'og:description',content:'Library Catalogue school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="books"/>});
