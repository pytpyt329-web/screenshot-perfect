import { z } from 'zod';
import type { Json } from '@/integrations/supabase/types';
export const genres = ['โรแมนติกแฟนตาซี', 'แฟนตาซี', 'ย้อนยุค', 'โรแมนติก', 'ร่วมสมัย', 'ไซไฟ', 'สยองขวัญ'] as const;
export const aspectRatios = ['9:16', '16:9', '1:1', '4:5'] as const;
const text = (max: number) => z.string().trim().max(max);
export const settingsSchema = z.object({ videoPlatform: text(60), clipDurationSeconds: z.coerce.number().int().min(1,'ความยาวคลิปต้องอย่างน้อย 1 วินาที').max(120), aspectRatio: z.enum(aspectRatios), dialogueLanguage: text(60), imageStyle: text(120) });
export const projectSchema = z.object({
 title: z.string().trim().min(1,'กรุณาใส่ชื่อเรื่อง').max(120), genre: z.enum(genres), episode_count: z.coerce.number().int().min(1,'จำนวนตอนต้องอย่างน้อย 1').max(999),
 episode_duration: text(60), audience: text(120), visual_style: text(120), spoken_language: text(60), tone: text(120),
 hero_image_url: z.union([z.literal(''), z.string().trim().url('ลิงก์ภาพปกไม่ถูกต้อง').startsWith('https://','ลิงก์ภาพปกต้องขึ้นต้นด้วย https://').max(1000)]),
 logline: text(500), synopsis: text(3000), overall_plot: text(3000), beginning: text(2000), conflict: text(2000), climax: text(2000), resolution: text(2000),
 settings: settingsSchema,
});
export type ProjectSettings = z.infer<typeof settingsSchema>;
export type Project = { id: string; title: string; genre: string; description: string; subtitle: string; progress: number; episode_count: number; character_count: number; scene_count: number; words: number; videos: number; created_at: string;
 episode_duration: string; audience: string; visual_style: string; spoken_language: string; tone: string; hero_image_url: string; logline: string; synopsis: string; overall_plot: string; beginning: string; conflict: string; climax: string; resolution: string; settings: NonNullable<Json> };
export function filterProjects(projects: Project[], search: string, selected: string) { return projects.filter(p => (selected === 'all' || p.id === selected) && p.title.toLowerCase().includes(search.trim().toLowerCase())); }
export function dashboardStats(projects: Project[], selected: string) { const p = projects.find(p => p.id === selected); if (p) return [1,p.episode_count,p.character_count,p.scene_count,p.words,p.videos]; return [12 + Math.max(0,projects.length-3),48,32,156,24500,18]; }
