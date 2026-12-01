import {createRoute} from '@tanstack/react-router';
import {rootRoute,RouteError} from './__root';
import {queryClient,rowsQuery} from '../lib/api';
import {LeavingCertificates} from '../components/Documents';
export const printcertificatesRoute=createRoute({getParentRoute:()=>rootRoute,path:'/print-certificates',errorComponent:RouteError,head:()=>({meta:[{title:'Leaving Certificate Printing | Tanga Technical School'},{name:'description',content:'Leaving Certificate Printing for Tanga Technical School'},{property:'og:title',content:'Leaving Certificate Printing | Tanga Technical School'},{property:'og:description',content:'Leaving Certificate Printing school management'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]}),component:()=> <LeavingCertificates/>});
