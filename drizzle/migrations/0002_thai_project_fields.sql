DO $$ DECLARE r record; BEGIN FOR r IN SELECT conname FROM pg_constraint WHERE conrelid='public.projects'::regclass AND contype='c' AND pg_get_constraintdef(oid) ILIKE '%genre%' LOOP EXECUTE format('ALTER TABLE public.projects DROP CONSTRAINT %I', r.conname); END LOOP; END $$;
ALTER TABLE public.projects
 ADD COLUMN episode_duration text NOT NULL DEFAULT '',
 ADD COLUMN audience text NOT NULL DEFAULT '',
 ADD COLUMN visual_style text NOT NULL DEFAULT '',
 ADD COLUMN spoken_language text NOT NULL DEFAULT '',
 ADD COLUMN tone text NOT NULL DEFAULT '',
 ADD COLUMN hero_image_url text NOT NULL DEFAULT '',
 ADD COLUMN logline text NOT NULL DEFAULT '',
 ADD COLUMN synopsis text NOT NULL DEFAULT '',
 ADD COLUMN overall_plot text NOT NULL DEFAULT '',
 ADD COLUMN beginning text NOT NULL DEFAULT '',
 ADD COLUMN conflict text NOT NULL DEFAULT '',
 ADD COLUMN climax text NOT NULL DEFAULT '',
 ADD COLUMN resolution text NOT NULL DEFAULT '',
 ADD COLUMN settings jsonb NOT NULL DEFAULT '{"videoPlatform":"","clipDurationSeconds":8,"aspectRatio":"9:16","dialogueLanguage":"","imageStyle":""}'::jsonb;
DROP POLICY "Create a new draft project" ON public.projects;
CREATE POLICY "Create a new draft project" ON public.projects FOR INSERT TO anon, authenticated WITH CHECK (
 progress = 0 AND character_count = 0 AND scene_count = 0 AND words = 0 AND videos = 0 AND subtitle = 'New production'
 AND episode_count BETWEEN 0 AND 999 AND char_length(title) BETWEEN 1 AND 120 AND char_length(genre) BETWEEN 1 AND 60
 AND char_length(hero_image_url) <= 1000 AND (hero_image_url = '' OR hero_image_url ~ '^https://')
 AND char_length(logline||synopsis||overall_plot||beginning||conflict||climax||resolution) <= 20000
 AND char_length(episode_duration||audience||visual_style||spoken_language||tone) <= 600
 AND jsonb_typeof(settings) = 'object' AND pg_column_size(settings) <= 2000);
INSERT INTO public.projects (title, genre, description, subtitle, progress, episode_count, character_count, scene_count, words, videos, episode_duration, audience, visual_style, spoken_language, tone, logline, synopsis, overall_plot, beginning, conflict, climax, resolution, settings, created_at) VALUES
('เงารักใต้แสงจันทร์','โรแมนติกแฟนตาซี','หญิงสาวผู้มองเห็นเงาของคนตาย กับเจ้าชายที่ถูกสาปให้มีชีวิตได้เพียงใต้แสงจันทร์','ตอนที่ 1: คืนจันทร์เต็มดวง',45,20,8,64,12800,5,'2 นาที','ผู้หญิงอายุ 18-35 ปี','ภาพยนตร์โทนเย็น แสงจันทร์สีเงิน','ไทย','โรแมนติก ลึกลับ ซึ้ง',
'หญิงสาวผู้มองเห็นเงาวิญญาณต้องช่วยเจ้าชายต้องคำสาปก่อนจันทร์ดับครั้งสุดท้าย',
'ลำดวน ช่างทอผ้าในหมู่บ้านริมน้ำ มองเห็นเงาของผู้ที่จากไปได้ตั้งแต่เด็ก คืนหนึ่งเธอพบชายหนุ่มที่ไม่มีเงา เขาคือเจ้าชายอินทรา ผู้ถูกสาปให้มีตัวตนเฉพาะใต้แสงจันทร์ ทั้งสองต้องตามหาผู้ร่ายคำสาปก่อนครบร้อยคืน',
'ความรักที่ก่อตัวขึ้นระหว่างสองโลก ขณะที่ความลับของคำสาปเชื่อมโยงกับอดีตของครอบครัวลำดวนเอง',
'ลำดวนเห็นชายไม่มีเงายืนอยู่ริมท่าน้ำในคืนจันทร์เต็มดวง',
'แม่มดผู้ร่ายคำสาปคือยายของลำดวน และการถอนคำสาปต้องแลกด้วยพลังมองเห็นเงาของเธอ',
'คืนจันทร์ดับครั้งสุดท้าย ลำดวนต้องเลือกระหว่างพลังของตนกับชีวิตของอินทรา',
'ลำดวนยอมสละพลัง อินทรากลับมามีเงาอีกครั้ง และทั้งสองได้อยู่ร่วมกันใต้แสงตะวัน',
'{"videoPlatform":"TikTok","clipDurationSeconds":8,"aspectRatio":"9:16","dialogueLanguage":"ไทย","imageStyle":"Cinematic Moonlight"}'::jsonb, now() + interval '1 minute');