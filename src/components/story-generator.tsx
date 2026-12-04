import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Sparkles, Save, Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { genres } from '@/lib/studio-data';
import { useWorkspace } from './studio-shell';
type Story = { title:string; logline:string; synopsis:string; overallPlot:string; beginning:string; conflict:string; climax:string; resolution:string };
type Ep = { episodeNumber:number; title:string; summary:string; keyConflict:string; cliffhanger:string; estimatedDuration:string };
const storyFields:[keyof Story,string][]=[['title','ชื่อเรื่อง'],['logline','เรื่องย่อสั้น'],['synopsis','เรื่องย่อ'],['overallPlot','พล็อตหลัก'],['beginning','เปิดเรื่อง'],['conflict','ความขัดแย้ง'],['climax','จุดพีค'],['resolution','บทสรุป']];
export function buildEpisodes(count:number, s:Story, duration:string):Ep[] { const n=Math.min(Math.max(1,count),50); return Array.from({length:n},(_,i)=>{const stage=i===0?s.beginning:i===n-1?s.resolution:i>=n-2?s.climax:s.conflict; return {episodeNumber:i+1,title:`${s.title} ตอนที่ ${i+1}`,summary:stage,keyConflict:i===n-1?s.climax:s.conflict,cliffhanger:i===n-1?'':'ความลับใหม่ถูกเปิดเผยในตอนถัดไป',estimatedDuration:duration};}); }
const In=({l,n,d,t}:{l:string;n:string;d?:string|number;t?:string})=><label className="field">{l}<input name={n} type={t??'text'} defaultValue={d}/></label>;
const Ta=({l,n}:{l:string;n:string})=><label className="field">{l}<textarea name={n}/></label>;
export function StoryGenerator() {
 const qc=useQueryClient(); const {setSelected}=useWorkspace();
 const [meta,setMeta]=useState({genre:genres[0] as string,episode_count:3,episode_duration:'3 นาที',audience:'',visual_style:'',spoken_language:'ไทย',tone:''});
 const [loading,setLoading]=useState(false); const [saving,setSaving]=useState(false); const [story,setStory]=useState<Story|null>(null); const [eps,setEps]=useState<Ep[]>([]);
 function generate(e:FormEvent<HTMLFormElement>){e.preventDefault(); const f=new FormData(e.currentTarget); const g=(k:string)=>String(f.get(k)??'').trim();
  const s:Story={title:g('title'),logline:g('logline'),synopsis:g('synopsis'),overallPlot:g('overallPlot'),beginning:g('beginning'),conflict:g('conflict'),climax:g('climax'),resolution:g('resolution')};
  if(!s.title){toast.error('กรุณาใส่ชื่อเรื่อง');return;} const m={genre:g('genre'),episode_count:Math.min(50,Math.max(1,Number(g('episode_count'))||1)),episode_duration:g('episode_duration'),audience:g('audience'),visual_style:g('visual_style'),spoken_language:g('spoken_language'),tone:g('tone')};
  setLoading(true); setTimeout(()=>{setMeta(m);setStory(s);setEps(buildEpisodes(m.episode_count,s,m.episode_duration));setLoading(false);},1500);}
 async function save(){ if(!story||!story.title.trim()){toast.error('กรุณาใส่ชื่อเรื่อง');return;} setSaving(true);
  const {data,error}=await supabase.from('projects').insert({title:story.title.trim().slice(0,120),genre:meta.genre,episode_count:eps.length,episode_duration:meta.episode_duration,audience:meta.audience,visual_style:meta.visual_style,spoken_language:meta.spoken_language,tone:meta.tone,logline:story.logline,synopsis:story.synopsis,overall_plot:story.overallPlot,beginning:story.beginning,conflict:story.conflict,climax:story.climax,resolution:story.resolution,description:story.logline}).select().single();
  if(error||!data){setSaving(false);toast.error('บันทึกเรื่องไม่สำเร็จ กรุณาลองใหม่');return;}
  const r=eps.length?await supabase.from('episodes').insert(eps.map(x=>({project_id:data.id,episode_number:x.episodeNumber,title:x.title.trim()||`ตอนที่ ${x.episodeNumber}`,summary:x.summary,key_conflict:x.keyConflict,cliffhanger:x.cliffhanger,estimated_duration:x.estimatedDuration}))):{error:null};
  setSaving(false); if(r.error){toast.error('บันทึกเรื่องแล้ว แต่บันทึกบางตอนไม่สำเร็จ');} else toast.success('บันทึกเรื่องและทุกตอนแล้ว');
  qc.invalidateQueries({queryKey:['projects']}); qc.invalidateQueries({queryKey:['studio-content']}); setSelected(data.id);}
 const upd=(i:number,k:keyof Ep,v:string)=>setEps(l=>l.map((x,j)=>j===i?{...x,[k]:v}:x));
 return <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 text-left">
  <form onSubmit={generate} className="studio-workspace grid gap-3 content-start"><h2>ข้อมูลเรื่อง</h2>
   <In l="ชื่อเรื่อง" n="title"/><label className="field">แนวเรื่อง<select name="genre">{genres.map(x=><option key={x}>{x}</option>)}</select></label>
   <div className="grid sm:grid-cols-2 gap-3"><In l="จำนวนตอน" n="episode_count" t="number" d={3}/><In l="ระยะเวลาต่อตอน" n="episode_duration" d="3 นาที"/><In l="กลุ่มผู้ชม" n="audience"/><In l="สไตล์ภาพ" n="visual_style"/><In l="ภาษาพูด" n="spoken_language" d="ไทย"/><In l="โทนเรื่อง" n="tone"/></div>
   <Ta l="เรื่องย่อสั้น" n="logline"/><Ta l="เรื่องย่อ" n="synopsis"/><Ta l="พล็อตหลัก" n="overallPlot"/><Ta l="เปิดเรื่อง" n="beginning"/><Ta l="ความขัดแย้ง" n="conflict"/><Ta l="จุดพีค" n="climax"/><Ta l="บทสรุป" n="resolution"/>
   <Button type="submit" disabled={loading}>{loading?<Loader2 className="animate-spin"/>:<Sparkles/>}{loading?'กำลังสร้างเรื่อง...':'สร้างเรื่อง'}</Button></form>
  <section className="studio-workspace grid gap-3 content-start"><h2>ผลลัพธ์</h2>
   {loading?<div className="empty-state flex items-center gap-2 justify-center"><Loader2 className="animate-spin" size={14}/>กำลังสร้างเรื่อง...</div>:!story?<div className="empty-state">กรอกแบบฟอร์มแล้วกด สร้างเรื่อง</div>:<>
   {storyFields.map(([k,l])=><label key={k} className="field">{l}{k==='title'?<input value={story[k]} onChange={e=>setStory({...story,[k]:e.target.value})}/>:<textarea value={story[k]} onChange={e=>setStory({...story,[k]:e.target.value})}/>}</label>)}
   <h2 className="mt-2">รายการตอนทั้งหมด ({eps.length})</h2>
   {eps.map((x,i)=><article key={i} className="project-row grid gap-2" style={{display:'grid'}}><div className="text-xs text-primary font-semibold">ตอนที่ {x.episodeNumber}</div>
    <label className="field">ชื่อตอน<input value={x.title} onChange={e=>upd(i,'title',e.target.value)}/></label><label className="field">เรื่องย่อตอน<textarea value={x.summary} onChange={e=>upd(i,'summary',e.target.value)}/></label><label className="field">ความขัดแย้งหลัก<input value={x.keyConflict} onChange={e=>upd(i,'keyConflict',e.target.value)}/></label><label className="field">จุดหักมุม<input value={x.cliffhanger} onChange={e=>upd(i,'cliffhanger',e.target.value)}/></label><label className="field">ระยะเวลาโดยประมาณ<input value={x.estimatedDuration} onChange={e=>upd(i,'estimatedDuration',e.target.value)}/></label></article>)}
   <div className="flex flex-wrap gap-2 justify-end"><Button variant="outline" onClick={()=>setEps(l=>[...l,{episodeNumber:l.length+1,title:`${story.title} ตอนที่ ${l.length+1}`,summary:'',keyConflict:'',cliffhanger:'',estimatedDuration:meta.episode_duration}])}><Plus/>สร้างตอนใหม่</Button><Button onClick={save} disabled={saving}><Save/>{saving?'กำลังบันทึก...':'บันทึกเรื่อง'}</Button></div></>}
  </section></div>;
}
