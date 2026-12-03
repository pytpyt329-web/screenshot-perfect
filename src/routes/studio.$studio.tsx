import { createFileRoute, notFound } from '@tanstack/react-router';
import { StudioPage } from '@/components/studio-page';
import { pageTitle, studios, extraPages } from '@/components/studio-config';
export const Route = createFileRoute('/studio/$studio')({
 beforeLoad:({params})=>{if(![...studios,...extraPages].some(s=>s.slug===params.studio))throw notFound();},
 head:({params})=>({meta:[{title:`${pageTitle(params.studio)} | WORK NOW STUDIO`},{name:'description',content:`${pageTitle(params.studio)} — your short drama creative workspace at WORK NOW STUDIO.`},{property:'og:title',content:`${pageTitle(params.studio)} | WORK NOW STUDIO`},{property:'og:description',content:`Build your drama in the ${pageTitle(params.studio)} workspace.`},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:StudioRoute,
});
function StudioRoute(){const {studio}=Route.useParams();return <StudioPage key={studio} slug={studio}/>;}
