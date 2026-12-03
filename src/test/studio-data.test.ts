import { describe, it, expect } from 'vitest';
import { dashboardStats, filterProjects, projectSchema, genres, type Project } from '@/lib/studio-data';
const base = {description:'',subtitle:'',progress:0,character_count:12,created_at:'2026-12-03',episode_duration:'',audience:'',visual_style:'',spoken_language:'',tone:'',hero_image_url:'',logline:'',synopsis:'',overall_plot:'',beginning:'',conflict:'',climax:'',resolution:'',settings:{}};
const projects: Project[] = [{...base,id:'moon',title:'เงารักใต้แสงจันทร์',genre:'โรแมนติกแฟนตาซี',episode_count:12,scene_count:56,words:9500,videos:6},{...base,id:'bangkok',title:'Cyber Love in Bangkok',genre:'โรแมนติก',episode_count:15,scene_count:60,words:8000,videos:8}];
const valid = {title:'เรื่องใหม่',genre:genres[0],episode_count:20,episode_duration:'2 นาที',audience:'',visual_style:'',spoken_language:'ไทย',tone:'',hero_image_url:'',logline:'',synopsis:'',overall_plot:'',beginning:'',conflict:'',climax:'',resolution:'',settings:{videoPlatform:'TikTok',clipDurationSeconds:8,aspectRatio:'9:16',dialogueLanguage:'ไทย',imageStyle:''}};
describe('Studio project rules',()=>{
 it('shows the initial mock totals',()=>{expect(dashboardStats(projects,'all')).toEqual([12,48,32,156,24500,18]);});
 it('searches projects by title',()=>{expect(filterProjects(projects,'เงารัก','all').map(p=>p.id)).toEqual(['moon']);});
 it('project dropdown restricts projects and counts',()=>{expect(filterProjects(projects,'','bangkok').map(p=>p.id)).toEqual(['bangkok']);expect(dashboardStats(projects,'bangkok')).toEqual([1,15,12,60,8000,8]);});
 it('accepts a complete project with settings',()=>{expect(projectSchema.safeParse(valid).success).toBe(true);});
 it('requires a nonblank title',()=>{expect(projectSchema.safeParse({...valid,title:'  '}).success).toBe(false);});
 it('rejects a non-https cover image',()=>{expect(projectSchema.safeParse({...valid,hero_image_url:'http://x.com/a.jpg'}).success).toBe(false);});
});
