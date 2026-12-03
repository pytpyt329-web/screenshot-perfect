import { Sparkles, Users, PenLine, LayoutDashboard, Image, Video, Mic, FolderOpen, Settings, Library, type LucideIcon } from 'lucide-react';
export type Studio = { slug: string; title: string; icon: LucideIcon; tone: string; description: string; stats: [string,string][]; status: string; action: string };
export const studios: Studio[] = [
{slug:'story-generator',title:'สร้างเรื่อง',icon:Sparkles,tone:'purple',description:'คิดไอเดียและพัฒนาพล็อตละครสั้นด้วย AI',stats:[['24','เรื่องที่สร้าง'],['12','กำลังพัฒนา']],status:'ใช้งาน',action:'สร้างเรื่องใหม่'},
{slug:'characters',title:'ตัวละคร',icon:Users,tone:'blue',description:'สร้างและจัดการตัวละคร พร้อมประวัติและบุคลิก',stats:[['32','ตัวละคร'],['8','ตัวละครหลัก']],status:'ใช้งาน',action:'จัดการตัวละคร'},
{slug:'script-writer',title:'เขียนบท',icon:PenLine,tone:'green',description:'เขียนและแก้ไขบทแต่ละตอนอย่างเป็นระบบ',stats:[['48','ตอน'],['24.5K','คำที่เขียน']],status:'กำลังทำ',action:'เขียนต่อ'},
{slug:'storyboard-studio',title:'สตอรี่บอร์ด',icon:LayoutDashboard,tone:'orange',description:'วางฉากและลำดับช็อตให้เห็นภาพก่อนถ่ายทำ',stats:[['156','ฉาก'],['24','สตอรี่บอร์ด']],status:'ใช้งาน',action:'ดูสตอรี่บอร์ด'},
{slug:'image-studio',title:'สร้างภาพ',icon:Image,tone:'pink',description:'สร้างภาพปก โปสเตอร์ และภาพตัวละคร',stats:[['324','ภาพ'],['18','สไตล์']],status:'พร้อม',action:'สร้างภาพ'},
{slug:'video-prompt-studio',title:'สร้างพรอมต์วิดีโอ',icon:Video,tone:'red',description:'เขียนพรอมต์สำหรับแพลตฟอร์มสร้างวิดีโอ AI',stats:[['89','พรอมต์'],['18','วิดีโอ']],status:'ใช้งาน',action:'สร้างพรอมต์'},
{slug:'voice-audio-studio',title:'เสียงและเพลง',icon:Mic,tone:'teal',description:'สร้างเสียงพากย์ บทพูด และเสียงประกอบ',stats:[['56','ไฟล์เสียง'],['12','เสียงพากย์']],status:'พร้อม',action:'สร้างเสียง'},
];
export const extraPages = [{slug:'projects',title:'โปรเจกต์ของฉัน',icon:FolderOpen},{slug:'library',title:'คลัง',icon:Library},{slug:'settings',title:'ตั้งค่า',icon:Settings}];
export function pageTitle(slug: string) { return studios.find(s=>s.slug===slug)?.title ?? extraPages.find(p=>p.slug===slug)?.title ?? 'สตูดิโอ'; }
