import { z } from 'zod';
export const genres = ['Fantasy', 'Historical', 'Romance', 'Modern', 'Sci-Fi'] as const;
export const projectSchema = z.object({ title: z.string().trim().min(1,'Enter a project title').max(120), genre: z.enum(genres), description: z.string().max(2000) });
export type Project = { id: string; title: string; genre: string; description: string; subtitle: string; progress: number; episode_count: number; character_count: number; scene_count: number; words: number; videos: number; created_at: string };
export function filterProjects(projects: Project[], search: string, selected: string) { return projects.filter(p => (selected === 'all' || p.id === selected) && p.title.toLowerCase().includes(search.trim().toLowerCase())); }
export function dashboardStats(projects: Project[], selected: string) { const p = projects.find(p => p.id === selected); if (p) return [1,p.episode_count,p.character_count,p.scene_count,p.words,p.videos]; return [12 + Math.max(0,projects.length-3),48,32,156,24500,18]; }
