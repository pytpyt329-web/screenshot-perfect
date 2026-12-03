import { describe, it, expect } from 'vitest';
import { dashboardStats, filterProjects, projectSchema, type Project } from '@/lib/studio-data';
const projects: Project[] = [{id:'chen', title:'The Legend of Chen Tian',genre:'Fantasy',description:'A warrior story',subtitle:'Episode 1',progress:68,episode_count:12,character_count:12,scene_count:56,words:9500,videos:6,created_at:'2026-12-03'},{id:'bangkok',title:'Cyber Love in Bangkok',genre:'Romance',description:'A romance',subtitle:'Modern Romance',progress:82,episode_count:15,character_count:12,scene_count:60,words:8000,videos:8,created_at:'2026-12-03'}];
describe('Studio project rules',()=>{
 it('shows the requested initial mock totals',()=>{expect(dashboardStats(projects,'all')).toEqual([12,48,32,156,24500,18]);});
 it('searches recent projects by title ignoring case',()=>{expect(filterProjects(projects,'CHEN','all').map(p=>p.id)).toEqual(['chen']);});
 it('project dropdown restricts projects and dashboard counts',()=>{expect(filterProjects(projects,'','bangkok').map(p=>p.id)).toEqual(['bangkok']);expect(dashboardStats(projects,'bangkok')).toEqual([1,15,12,60,8000,8]);});
 it('allows exactly the five requested genres',()=>{for(const genre of ['Fantasy','Historical','Romance','Modern','Sci-Fi']) expect(projectSchema.safeParse({title:'New Drama',genre,description:''}).success).toBe(true); expect(projectSchema.safeParse({title:'New Drama',genre:'Western',description:''}).success).toBe(false);});
 it('requires a nonblank project title',()=>{expect(projectSchema.safeParse({title:'  ',genre:'Fantasy',description:''}).success).toBe(false);});
});
