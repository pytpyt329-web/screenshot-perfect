import { Sparkles, Users, PenLine, LayoutDashboard, Image, Video, Mic, FolderOpen, Settings, Library, type LucideIcon } from 'lucide-react';
export type Studio = { slug: string; title: string; icon: LucideIcon; tone: string; description: string; stats: [string,string][]; status: string; action: string };
export const studios: Studio[] = [
{slug:'story-generator',title:'Story Generator',icon:Sparkles,tone:'purple',description:'AI-powered story ideas and plot development for your dramas.',stats:[['24','Stories Generated'],['12','In Progress']],status:'Active',action:'Generate New Story'},
{slug:'characters',title:'Character Studio',icon:Users,tone:'blue',description:'Create and manage characters with AI-generated profiles and visuals.',stats:[['32','Characters'],['8','Main Characters']],status:'Active',action:'Manage Characters'},
{slug:'script-writer',title:'Script Writer',icon:PenLine,tone:'green',description:'Write and edit scripts with AI assistance and formatting tools.',stats:[['48','Episodes'],['24.5K','Words Written']],status:'In Progress',action:'Continue Writing'},
{slug:'storyboard-studio',title:'Storyboard Studio',icon:LayoutDashboard,tone:'orange',description:'Visualize your scenes with AI-generated storyboards and shot lists.',stats:[['156','Scenes'],['24','Storyboards']],status:'Active',action:'View Storyboards'},
{slug:'image-studio',title:'AI Image Studio',icon:Image,tone:'pink',description:'Generate stunning visuals, posters, and character art for your dramas.',stats:[['324','Images'],['18','Styles']],status:'Ready',action:'Generate Images'},
{slug:'video-prompt-studio',title:'Video Prompt Studio',icon:Video,tone:'red',description:'Create optimized prompts for AI video generation platforms.',stats:[['89','Prompts'],['18','Videos']],status:'Active',action:'Create Prompt'},
{slug:'voice-audio-studio',title:'Voice & Audio Studio',icon:Mic,tone:'teal',description:'Generate voiceovers, dialogue, and sound effects with AI voices.',stats:[['56','Audio Files'],['12','Voices']],status:'Ready',action:'Generate Audio'},
];
export const extraPages = [{slug:'projects',title:'My Projects',icon:FolderOpen},{slug:'library',title:'Library',icon:Library},{slug:'settings',title:'Settings',icon:Settings}];
export function pageTitle(slug: string) { return studios.find(s=>s.slug===slug)?.title ?? extraPages.find(p=>p.slug===slug)?.title ?? 'Studio'; }
