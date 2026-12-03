import { createFileRoute } from '@tanstack/react-router';
import { DramaDashboard } from '@/components/drama-dashboard';
export const Route = createFileRoute('/')({
 head:()=>({meta:[{title:'Dashboard | WORK NOW STUDIO'},{name:'description',content:'Your AI short drama production workspace. Manage projects, characters, scripts, storyboards, and creative studios.'},{property:'og:title',content:'WORK NOW STUDIO — Creative Dashboard'},{property:'og:description',content:'Bring your next short drama to life with seven creative studios.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:DramaDashboard,
});
