import { createFileRoute, useNavigate, Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { projectsQuery } from '@/lib/projects-query';
import { genres, aspectRatios, projectSchema, type Project } from '@/lib/studio-data';
import { useWorkspace } from '@/components/studio-shell';
export const Route = createFileRoute('/new-project')({
 head:()=>({meta:[{title:'สร้างโปรเจกต์ใหม่ | WORK NOW STUDIO'},{name:'description',content:'กรอกรายละเอียดโปรเจกต์ละครสั้นและตั้งค่าการผลิต'}]}),
 component:NewProject,
});
const F=({label,name,ph,area,type,def}:{label:string;name:string;ph?:string;area?:boolean;type?:string;def?:string})=><label className="field">{label}{area?<textarea name={name} placeholder={ph} defaultValue={def}/>:<input name={name} type={type??'text'} placeholder={ph} defaultValue={def}/>}</label>;
function NewProject(){
 const nav=useNavigate(); const qc=useQueryClient(); const {setSelected}=useWorkspace(); const [saving,setSaving]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault(); const f=new FormData(e.currentTarget); const g=(k:string)=>String(f.get(k)??'');
  const r=projectSchema.safeParse({title:g('title'),genre:g('genre'),episode_count:g('episode_count'),episode_duration:g('episode_duration'),audience:g('audience'),visual_style:g('visual_style'),spoken_language:g('spoken_language'),tone:g('tone'),hero_image_url:g('hero_image_url'),logline:g('logline'),synopsis:g('synopsis'),overall_plot:g('overall_plot'),beginning:g('beginning'),conflict:g('conflict'),climax:g('climax'),resolution:g('resolution'),settings:{videoPlatform:g('videoPlatform'),clipDurationSeconds:g('clipDurationSeconds'),aspectRatio:g('aspectRatio'),dialogueLanguage:g('dialogueLanguage'),imageStyle:g('imageStyle')}});
  if(!r.success){toast.error(r.error.issues[0]?.message??'กรุณาตรวจสอบข้อมูล');return;}
  setSaving(true); const {data,error}=await supabase.from('projects').insert({...r.data,description:r.data.logline}).select().single(); setSaving(false);
  if(error||!data){toast.error('บันทึกไม่สำเร็จ กรุณาลองใหม่');return;}
  qc.setQueryData(projectsQuery.queryKey,(old:Project[]|undefined)=>[data as Project,...(old??[])]); setSelected(data.id); toast.success('บันทึกโปรเจกต์แล้ว'); nav({to:'/'});}
 return <><div className="page-heading"><div><div className="eyebrow">โปรเจกต์ใหม่</div><h1>สร้างโปรเจกต์ใหม่</h1><p className="page-subtitle">กรอกรายละเอียดเรื่องและการตั้งค่าการผลิต</p></div><Button variant="outline" asChild><Link to="/"><ArrowLeft/>กลับแดชบอร์ด</Link></Button></div>
 <form onSubmit={submit} className="grid gap-6">
  <section className="studio-workspace text-left grid gap-3"><h2>ข้อมูลโปรเจกต์</h2><div className="grid md:grid-cols-2 gap-3">
   <F label="ชื่อเรื่อง" name="title" ph="ตั้งชื่อละครของคุณ"/>
   <label className="field">แนวเรื่อง<select name="genre">{genres.map(x=><option key={x}>{x}</option>)}</select></label>
   <F label="จำนวนตอน" name="episode_count" type="number" def="10"/><F label="ระยะเวลาต่อตอน" name="episode_duration" ph="เช่น 2 นาที"/>
   <F label="กลุ่มผู้ชม" name="audience" ph="เช่น ผู้หญิงอายุ 18-35 ปี"/><F label="สไตล์ภาพ" name="visual_style" ph="เช่น ภาพยนตร์โทนเย็น"/>
   <F label="ภาษาพูด" name="spoken_language" def="ไทย"/><F label="โทนเรื่อง" name="tone" ph="เช่น โรแมนติก ลึกลับ"/>
   <div className="md:col-span-2"><F label="ภาพปก (ลิงก์ https)" name="hero_image_url" type="url" ph="https://..."/></div></div></section>
  <section className="studio-workspace text-left grid gap-3"><h2>เนื้อเรื่อง</h2><F label="เรื่องย่อสั้น" name="logline" area ph="สรุปเรื่องในประโยคเดียว"/><F label="เรื่องย่อ" name="synopsis" area/><F label="พล็อตหลัก" name="overall_plot" area/><div className="grid md:grid-cols-2 gap-3"><F label="เปิดเรื่อง" name="beginning" area/><F label="ความขัดแย้ง" name="conflict" area/><F label="จุดพีค" name="climax" area/><F label="บทสรุป" name="resolution" area/></div></section>
  <section className="studio-workspace text-left grid gap-3"><h2>ตั้งค่าการผลิต</h2><div className="grid md:grid-cols-2 gap-3">
   <F label="แพลตฟอร์มวิดีโอ" name="videoPlatform" def="TikTok"/><F label="ความยาวคลิปต่อฉาก (วินาที)" name="clipDurationSeconds" type="number" def="8"/>
   <label className="field">อัตราส่วนภาพ<select name="aspectRatio">{aspectRatios.map(x=><option key={x}>{x}</option>)}</select></label>
   <F label="ภาษาบทพูด" name="dialogueLanguage" def="ไทย"/><div className="md:col-span-2"><F label="สไตล์ภาพ (สำหรับสร้างภาพ)" name="imageStyle" ph="เช่น Cinematic Moonlight"/></div></div></section>
  <div className="flex justify-end gap-2"><Button type="button" variant="outline" asChild><Link to="/">ยกเลิก</Link></Button><Button type="submit" disabled={saving}><Save/>{saving?'กำลังบันทึก...':'บันทึกโปรเจกต์'}</Button></div>
 </form></>;
}
