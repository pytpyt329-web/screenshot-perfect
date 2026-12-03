CREATE TABLE public.projects (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 120), genre text NOT NULL CHECK (genre IN ('Fantasy','Historical','Romance','Modern','Sci-Fi')), description text NOT NULL DEFAULT '' CHECK (length(description) <= 2000), subtitle text NOT NULL DEFAULT 'New production', progress integer NOT NULL DEFAULT 0 CHECK(progress BETWEEN 0 AND 100), episode_count integer NOT NULL DEFAULT 0, character_count integer NOT NULL DEFAULT 0, scene_count integer NOT NULL DEFAULT 0, words integer NOT NULL DEFAULT 0, videos integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT ON public.projects TO anon, authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Shared workspace projects" ON public.projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Create a new draft project" ON public.projects FOR INSERT TO anon, authenticated WITH CHECK (progress = 0 AND episode_count = 0 AND character_count = 0 AND scene_count = 0 AND words = 0 AND videos = 0 AND subtitle = 'New production');
CREATE TABLE public.characters (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE, name text NOT NULL, description text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.characters TO anon, authenticated;
GRANT ALL ON public.characters TO service_role;
ALTER TABLE public.characters ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read shared characters" ON public.characters FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX characters_project_idx ON public.characters(project_id);
CREATE TABLE public.episodes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE, title text NOT NULL, episode_number integer NOT NULL, script text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.episodes TO anon, authenticated;
GRANT ALL ON public.episodes TO service_role;
ALTER TABLE public.episodes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read shared episodes" ON public.episodes FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX episodes_project_idx ON public.episodes(project_id);
CREATE TABLE public.scenes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), episode_id uuid NOT NULL REFERENCES public.episodes(id) ON DELETE CASCADE, title text NOT NULL, scene_number integer NOT NULL, description text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.scenes TO anon, authenticated;
GRANT ALL ON public.scenes TO service_role;
ALTER TABLE public.scenes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read shared scenes" ON public.scenes FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX scenes_episode_idx ON public.scenes(episode_id);
INSERT INTO public.projects(id,title,genre,subtitle,description,progress,episode_count,character_count,scene_count,words,videos) VALUES
('00000000-0000-4000-8000-000000000001','The Legend of Chen Tian','Fantasy','EP 01: The Demon-Subduing Necklace','A young warrior discovers a necklace that binds his destiny to an ancient demon.',68,12,12,56,9500,6),
('00000000-0000-4000-8000-000000000002','The Last Emperor''s Secret','Historical','Historical Drama','A forbidden secret threatens the future of an imperial dynasty.',45,8,8,40,7000,4),
('00000000-0000-4000-8000-000000000003','Cyber Love in Bangkok','Romance','Modern Romance','Two strangers find an unexpected connection in a futuristic Bangkok.',82,15,12,60,8000,8);
INSERT INTO public.characters(project_id,name,description) VALUES ('00000000-0000-4000-8000-000000000001','Chen Tian','A determined young warrior carrying the demon-subduing necklace.');
INSERT INTO public.episodes(id,project_id,title,episode_number,script) VALUES ('00000000-0000-4000-8000-000000000011','00000000-0000-4000-8000-000000000001','The Demon-Subduing Necklace',1,'EXT. MOUNTAIN TEMPLE — DUSK\nChen Tian approaches the temple, the necklace glowing beneath his robes.');
INSERT INTO public.scenes(episode_id,title,scene_number,description) VALUES ('00000000-0000-4000-8000-000000000011','The Mountain Temple',1,'Chen Tian arrives at the ancient temple as dusk settles over the mountains.');