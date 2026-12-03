import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Users, Film, Clapperboard } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { studioContentQuery } from '@/lib/projects-query';
import { useWorkspace } from './studio-shell';
type Kind='characters'|'episodes'|'scenes';
export function ProjectContent({kind}:{kind:Kind|'overview'}) {
 const {projects,selected,setSelected}=useWorkspace(); const qc=useQueryClient(); const {data,isLoading,isError}=useQuery(studioContentQuery);
 const [name,setName]=useState(''); const [body,setBody]=useState(''); const [episodeId,setEpisodeId]=useState(''); const [busy,setBusy]=useState(false);
 const project=projects.find(p=>p.id===selected);
 if(!project) return <div className="mt-6"><p className="text-muted-foreground text-xs mb-3">Choose a project to work on:</p><div className="flex flex-wrap gap-2">{projects.map(p=><Button key={p.id} variant="outline" size="sm" onClick={()=>setSelected(p.id)}>{p.title}</Button>)}</div></div>;
 if(isLoading) return <p className="text-muted-foreground text-xs mt-6">Loading project content...</p>;
 if(isError||!data) return <p className="text-destructive text-xs mt-6">Project content could not be loaded.</p>;
 const chars=data.characters.filter(c=>c.project_id===project.id); const eps=data.episodes.filter(e=>e.project_id===project.id); const epIds=new Set(eps.map(e=>e.id)); const scenes=data.scenes.filter(s=>epIds.has(s.episode_id));
 const targetEp=episodeId||eps[0]?.id||'';
 async function add(e:FormEvent){e.preventDefault(); if(!project)return; const t=name.trim(); if(!t){toast.error('Enter a name or title first.');return;} setBusy(true);
  const res= kind==='characters'? await supabase.from('characters').insert({project_id:project.id,name:t.slice(0,120),description:body.slice(0,2000)})
   : kind==='episodes'? await supabase.from('episodes').insert({project_id:project.id,title:t.slice(0,160),script:body.slice(0,20000),episode_number:Math.max(0,...eps.map(x=>x.episode_number))+1})
   : await supabase.from('scenes').insert({episode_id:targetEp,title:t.slice(0,160),description:body.slice(0,2000),scene_number:Math.max(0,...scenes.filter(s=>s.episode_id===targetEp).map(x=>x.scene_number))+1});
  setBusy(false); if(res.error){toast.error('Could not save. Please try again.');return;} setName('');setBody('');toast.success('Saved to your project.'); qc.invalidateQueries({queryKey:['studio-content']});}
 const list=(k:Kind)=> k==='characters'? chars.map(c=>({id:c.id,title:c.name,text:c.description,meta:'Character'})) : k==='episodes'? eps.map(e=>({id:e.id,title:`Episode ${e.episode_number}: ${e.title}`,text:e.script,meta:`${e.script.trim()?e.script.trim().split(/\s+/).length:0} words`})) : scenes.map(s=>({id:s.id,title:`Scene ${s.scene_number}: ${s.title}`,text:s.description,meta:eps.find(e=>e.id===s.episode_id)?.title??''}));
 const Items=({k}:{k:Kind})=>{const items=list(k);return items.length?<div className="grid gap-2">{items.map(i=><article key={i.id} className="project-row" style={{display:'block'}}><div className="flex justify-between gap-2"><h3 className="text-sm font-semibold truncate">{i.title}</h3><span className="text-muted-foreground text-[10px] shrink-0">{i.meta}</span></div>{i.text&&<p className="text-muted-foreground text-xs mt-1 whitespace-pre-wrap line-clamp-4">{i.text}</p>}</article>)}</div>:<div className="empty-state">Nothing here yet.</div>;};
 if(kind==='overview') return <div className="grid md:grid-cols-3 gap-4 mt-6">{([['characters','Characters',Users],['episodes','Episodes',Film],['scenes','Scenes',Clapperboard]] as const).map(([k,l,I])=><section key={k}><h2 className="flex items-center gap-2 text-sm font-semibold mb-2"><I size={14}/>{l} ({list(k).length})</h2><Items k={k}/></section>)}</div>;
 const label=kind==='characters'?'Character name':kind==='episodes'?'Episode title':'Scene title'; const bodyLabel=kind==='characters'?'Profile and personality':kind==='episodes'?'Script':'Shot description';
 return <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 mt-6 text-left"><form onSubmit={add} className="grid gap-3">{kind==='scenes'&&(eps.length?<label className="field">Episode<select value={targetEp} onChange={e=>setEpisodeId(e.target.value)}>{eps.map(e=><option key={e.id} value={e.id}>Episode {e.episode_number}: {e.title}</option>)}</select></label>:<p className="text-muted-foreground text-xs">Add an episode in Script Writer before planning scenes.</p>)}<label className="field">{label}<input value={name} onChange={e=>setName(e.target.value)} maxLength={kind==='characters'?120:160}/></label><label className="field">{bodyLabel}<textarea value={body} onChange={e=>setBody(e.target.value)} className="min-h-40" maxLength={kind==='episodes'?20000:2000}/></label><Button type="submit" disabled={busy||(kind==='scenes'&&!eps.length)}><Plus/>{kind==='characters'?'Add Character':kind==='episodes'?'Add Episode':'Add Scene'}</Button></form><Items k={kind}/></div>;
}
