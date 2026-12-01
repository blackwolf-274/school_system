import {createRootRoute,type ErrorComponentProps} from '@tanstack/react-router';
import {Shell} from '../components/Shell';
import {Button,ErrorBox,Page} from '../components/ui';
import {queryClient} from '../lib/api';
export function RouteError({error,reset}:ErrorComponentProps){return <Page title="Records Unavailable"><ErrorBox error={error}/><Button onClick={()=>{queryClient.resetQueries();reset();}}>Try again</Button></Page>;}
export const rootRoute=createRootRoute({component:Shell,errorComponent:RouteError,notFoundComponent:()=> <Page title="Page Not Found"><p>The requested school page does not exist.</p></Page>});
