// Build tanpa dependency: gabungkan template + data JSON menjadi public/index.html,
// dan tulis public/config.js dari environment variable Vercel (SUPABASE_URL, SUPABASE_ANON_KEY).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p) => readFileSync(join(root, p), 'utf8');
const js = (p) => rd(p).replace(/<\//g, '<\\/');

let body = rd('template.html')
  .replace('__LOGOS__', () => js('data/logos.json'))
  .replace('__DATA__', () => js('data/data.json'))
  .replace('__CHANGES__', () => js('data/changes.json'))
  .replace('__PROPOSALS__', () => js('data/rekap.json'))
  .replace('__RUMUS__', () => js('data/rumus20.json'))
  .replace('__MEETING__', () => js('data/meeting_stats.json'))
  .replace('__URGENT__', () => js('data/urgent3011.json'));

// <title> dan ikon ditaruh di <head> agar browser menampilkan logo di tab.
body = body.replace(/<title>[^<]*<\/title>\s*/, '').replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*>\s*/g, '');
const head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow">'
  + '<title>Markaz SEO</title><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">';
const html = `<!doctype html><html lang="id"><head>${head}</head><body>${body}</body></html>`;
mkdirSync(join(root, 'public'), { recursive: true });
for (const f of readdirSync(join(root, 'static'))) copyFileSync(join(root, 'static', f), join(root, 'public', f));
writeFileSync(join(root, 'public/index.html'), html);
// Data rekap ringkas untuk dibaca alat eksekusi (CORS dibuka di vercel.json untuk /data/*)
mkdirSync(join(root, 'public/data'), { recursive: true });
const rek = JSON.parse(rd('data/rekap.json')).map(p => ({ key: p.key, app: p.app, tab: p.tab, id: p.id, s1: p.s1, s2: p.s2, s3: p.s3, seo: p.seo, base: p.base, s4: p.s4, nkw: p.nkw, st11: p.status11, rr: !!((p.s4 && (p.s4 !== p.seo || p.s4 !== p.base)) || p.src === 'umum') }));
writeFileSync(join(root, 'public/data/rekap.json'), JSON.stringify(rek));
copyFileSync(join(root, 'tools/markaz-tool.js'), join(root, 'public/data/tool.js'));

// Default: project Supabase "markaz-seo-recap". Anon key memang dipakai di browser (bukan rahasia);
// akses data dibatasi oleh Row Level Security di supabase/schema.sql. Bisa ditimpa lewat env Vercel.
const DEFAULT_URL = 'https://zpmgxjvxslhvufmsgpav.supabase.co';
const DEFAULT_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwbWd4anZ4c2xodnVmbXNncGF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxNTQ5MTIsImV4cCI6MjExMDczMDkxMn0.fH9uR6NI8JIfRKPOw_APwY_G2Q9Y-7pDPWpuWG2x5qk';
const cfg = {
  supabaseUrl: process.env.SUPABASE_URL || DEFAULT_URL,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || DEFAULT_ANON,
};
writeFileSync(join(root, 'public/config.js'), `window.MARKAZ_CONFIG=${JSON.stringify(cfg)};\n`);
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB · Supabase ${cfg.supabaseUrl ? 'terisi' : 'BELUM diisi'}`);
