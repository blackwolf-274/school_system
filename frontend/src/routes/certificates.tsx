import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {Directory} from '../components/Directory';
import {queryClient,rowsQuery} from '../lib/api';
export const certificatesRoute=createRoute({getParentRoute:()=>rootRoute,path:'/certificates',loader:()=>sessionStorage.getItem('tts_session')?queryClient.ensureQueryData(rowsQuery('/certificates')):undefined,errorComponent:RouteError,head:()=>({meta:[{title:'Leaving Certificates | Tanga Technical School'},{name:'description',content:'Leaving Certificates for Tanga Technical School'},{property:'og:title',content:'Leaving Certificates | Tanga Technical School'},{property:'og:description',content:'Leaving Certificates school administration'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <Directory module="certificates"/>});
