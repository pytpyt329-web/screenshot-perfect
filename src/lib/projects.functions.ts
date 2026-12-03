import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export const getProjects = createServerFn({ method: 'GET' }).handler(async () => {
 const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
 if (!url || !key) throw new Error('Project storage is not available.');
 const client = createClient<Database>(url,key,{ auth:{persistSession:false,autoRefreshToken:false},global:{fetch: (input,init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_')) { headers.delete('Authorization'); headers.set('apikey',key); } return fetch(input,{...init,headers}); }} });
 const { data,error } = await client.from('projects').select('*').order('created_at',{ascending:false});
 if (error) throw new Error('Your projects could not be loaded. Please try again.');
 return data;
});
export const getStudioContent = createServerFn({ method: 'GET' }).handler(async () => {
 const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
 if (!url || !key) throw new Error('Studio storage is not available.');
 const client = createClient<Database>(url,key,{ auth:{persistSession:false,autoRefreshToken:false},global:{fetch: (input,init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_')) { headers.delete('Authorization'); headers.set('apikey',key); } return fetch(input,{...init,headers}); }} });
 const [c,e,s] = await Promise.all([client.from('characters').select('*').order('created_at'),client.from('episodes').select('*').order('episode_number'),client.from('scenes').select('*').order('scene_number')]);
 if (c.error||e.error||s.error) throw new Error('Studio content could not be loaded. Please try again.');
 return { characters:c.data, episodes:e.data, scenes:s.data };
});
