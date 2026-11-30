// Penyusun rencana perubahan 30/11. plan(REK, REV, FB, LIVE) -> rows perubahan3011
function makePlanner(){
const URG30 = {
  'jadiasn~Latsol~7':'Soal TIU Verbal Penalaran Induktif 2026',
  'jadiasn~Latsol~209':'Soal TIU Numerik Perbandingan Kuantitatif 2026',
  'jadiasn~Latsol~208':'Soal TIU Numerik Soal Cerita 2026',
  'jadiasn~Latsol~9':'Soal TIU Verbal Analitis 2026',
  'jadiasn~Latsol~11':'Soal TIU Numerik Deret Angka 2026',
  'jadiasn~Tryout~3':'Tryout SKD CPNS 2026'
};
const URGSEO = {
  'Soal TIU Verbal Penalaran Induktif 2026': {seo_name:'Soal TIU Verbal Penalaran Induktif 2026',seo_path_url:'/soal-tiu-verbal-penalaran-induktif-2026',seo_keyword:'Soal TIU Verbal Penalaran Induktif',seo_title:'Latihan Soal TIU Verbal Penalaran Induktif 2026 CPNS dan Pembahasan',seo_meta_description:'Latih penalaran induktif lewat soal TIU Verbal Penalaran Induktif 2026. Pelajari pembahasannya dan evaluasi jawabanmu untuk persiapan CPNS.',seo_description:'Latih kemampuan menarik kesimpulan dari pola dan contoh khusus melalui soal TIU Verbal Penalaran Induktif 2026. Pelajari pembahasannya untuk persiapan SKD CPNS.'},
  'Soal TIU Numerik Perbandingan Kuantitatif 2026': {seo_name:'Soal TIU Numerik Perbandingan Kuantitatif 2026',seo_path_url:'/soal-tiu-numerik-perbandingan-kuantitatif-2026',seo_keyword:'Soal TIU Numerik Perbandingan Kuantitatif',seo_title:'Soal TIU Numerik Perbandingan Kuantitatif 2026 dan Pembahasan CPNS',seo_meta_description:'Kerjakan soal TIU Numerik Perbandingan Kuantitatif 2026 dengan pembahasan untuk persiapan CPNS. Pahami pola soal dan evaluasi hasil latihanmu.',seo_description:'Latih perbandingan kuantitatif melalui soal TIU Numerik Perbandingan Kuantitatif 2026. Pelajari pembahasannya untuk membandingkan dua kuantitas berdasarkan informasi yang tersedia.'},
  'Soal TIU Numerik Soal Cerita 2026': {seo_name:'Soal TIU Numerik Soal Cerita 2026',seo_path_url:'/soal-tiu-numerik-soal-cerita-2026',seo_keyword:'Soal TIU Numerik Soal Cerita',seo_title:'Kumpulan Latihan Soal TIU Numerik Soal Cerita 2026 CPNS dan Pembahasan',seo_meta_description:'Latih penalaran soal cerita lewat soal TIU Numerik Soal Cerita 2026. Pelajari pembahasannya dan evaluasi jawabanmu untuk persiapan CPNS.',seo_description:'Latih penalaran soal cerita melalui soal TIU Numerik Soal Cerita 2026. Pelajari pembahasannya untuk mengubah informasi dalam cerita menjadi perhitungan.'}
};
const MAN30 = {
  'jadibeasiswa~Course~5':['revisi','Materi TIU LPDP','Academy setuju saran SEO (26/11)'],
  'jadipcpm~Latsol~132':['revisi','Soal PCPM BI 41 Diagrammatic Reasoning','Academy oke dengan saran SEO (26/11)'],
  'jadipcpm~Latsol~133':['revisi','Soal PCPM BI 41 Tes Pengetahuan Umum','Academy konfirmasi nama ini sudah benar (26/11)'],
  'jadisekdin~Tryout~130':['revisi','Tes Psikologi, Integritas, dan Kejujuran IPDN','Dikembalikan ke nama tes aslinya, Academy oke (26/11)'],
  'jadisekdin~Tryout~131':['revisi','Tes STAN Seleksi Lanjutan','Instansi di depan, sama seperti Soal'],
  'cerebrum~Latsol~30':['revisi','Soal UTBK Tujuh Subtes 2024','Academy oke tahun di belakang (26/11)'],
  'cerebrum~Tryout~208':['revisi','FR SNBT 2025','Revisi tim SEO 30/11: nama program FR SNBT, tidak perlu kata Tryout'],
  'jadibumn~Tryout~26':['dibahas',null,'Pilih salah satu: pakai RBB atau BUMN'],
  'jadibumn~Tryout~41':['dibahas',null,'Pilih salah satu: pakai RBB atau BUMN'],
  'jadibumn~Tryout~250':['dibahas',null,'Pilih salah satu: pakai RBB atau BUMN'],
  'jadibumn~Tryout~268':['dibahas',null,'Pilih salah satu: pakai RBB atau BUMN'],
  'jadiojk~Latsol~135':['dibahas',null,'Pilih: Soal OJK Structure atau Soal OJK Structure Test'],
  'jagotpa~Tryout~02':['dibahas',null,'Menunggu data keyword: TPA atau Tes Potensi Akademik'],
  'jagotpa~Latsol~06':['dibahas',null,'Nama sama dengan Latsol #91 (Soal TPA Penalaran), perlu pembeda'],
  'jadipppk~Course~42':['dibahas',null,'Nama sama dengan Course #5, perlu pembeda'],
  'jadipppk~Course~44':['dibahas',null,'Nama sama dengan Course #7, perlu pembeda'],
  'jadipppk~Course~46':['dibahas',null,'Nama sama dengan Course #8, perlu pembeda']
};
const CTX={cerebrum:'UTBK SNBT',jadiasn:'CPNS',jadibumn:'BUMN',jadipolisi:'Polri',jadiprajurit:'TNI',jadibeasiswa:'LPDP',jadiojk:'OJK',jadisekdin:'Sekolah Kedinasan',jagotpa:'TPA','toefl-academy':'TOEFL',jadipcpm:'PCPM BI',jadippg:'PPG',jadipppk:'PPPK',jagoukp:'UKP',psikoteskerja:'Psikotes Kerja'};
const norm=s=>String(s||'').toLowerCase().replace(/\s+-\s+/g,' ').replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
const stripYear=s=>String(s||'').replace(/\s*\b(19|20)\d{2}\b/g,'').replace(/\s+/g,' ').trim();
const slugify=s=>'/'+String(s).toLowerCase().replace(/sma\/k\b/g,'sma smk').replace(/&/g,' dan ').replace(/[\/()]/g,' ').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9\s-]/g,' ').split(/[\s-]+/).filter(Boolean).join('-');
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const len=s=>[...String(s||'')].length;
const GENERIC=/^(Soal|Materi|Tryout|Tes|Latihan|Kuis)\b/;
const lowFirst=s=>GENERIC.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s;
function seoJadi(fb){ const m=String(fb||'').match(/Jadi:\s*([^\n]*)$/); if(!m) return ''; return m[1].split(/\.\s/)[0].replace(/[.?]+$/,'').trim(); }
function final30(p,REV,FB){
  const old=p.base||p.s2||p.s1||'';
  if(URG30[p.key]) return {d:'urgent',name:URG30[p.key],note:'Perubahan tim produk 30/11'};
  const m=MAN30[p.key]; if(m) return {d:m[0],name:m[1]||p.s4||old,note:m[2]};
  const r=REV[p.key], st=r?r.status:'menunggu', j=seoJadi(FB[p.key]);
  if(st==='tolak') return {d:'tetap',name:old,note:'Tidak dipakai oleh Academy'};
  if(j) return {d:st==='setuju'?'setuju':'revisi',name:j,note:'Disepakati Academy + SEO'};
  if(r&&r.nama) return {d:'revisi',name:r.nama,note:'Nama revisi dari Academy'};
  if(st==='setuju') return {d:'setuju',name:p.s4||old,note:'Dipakai (saran 20/11)'};
  if(st==='revisi') return {d:'dibahas',name:p.s4||old,note:'Revisi tanpa nama yang disepakati'};
  if(p.rr) return {d:'belum',name:p.s4||old,note:'Belum ditinjau, memakai usulan 20/11'};
  return {d:'sesuai',name:p.s4||old,note:'Sudah sesuai rumus'};
}
// ganti nama lama -> baru di sebuah teks (tanpa beda huruf besar/kecil)
function swap(text,pairs){
  let t=String(text||''), hit=false;
  for(const [a,b] of pairs){
    if(!a||!b||norm(a)===norm(b)||a.length<4) continue;
    const re=new RegExp(esc(a).replace(/\s+/g,'\\s+').replace(/\\ -\\ |\s-\s/g,'\\s*-?\\s*'),'gi');
    t=t.replace(re,(mm)=>{ hit=true; return /^[a-z]/.test(mm)?lowFirst(b):b; });
  }
  return {t,hit};
}
function pick(opts,min,max){ const ok=opts.find(o=>len(o)>=min&&len(o)<=max); if(ok) return ok; const best=opts.slice().sort((x,y)=>Math.abs(len(x)-(min+max)/2)-Math.abs(len(y)-(min+max)/2))[0]; return best; }
function tpl(tab,F,app){
  const c=CTX[app]||''; const hasC=c&&norm(F).includes(norm(c)); const C=hasC?'':(' '+c); const f=lowFirst(F);
  const X=(H,T)=>{const o=[];H.forEach(h=>T.forEach(t=>o.push(h+t)));return o;};
  if(tab==='latsol') return {
    mt:X([`Kumpulan Latihan ${F}`,`Latihan ${F}`,`${F}`],[`${C} dan Pembahasan`,`${C} Lengkap dengan Pembahasan`,` dan Pembahasan Lengkap${C}`,`${C}: Latihan dan Pembahasan`,` dan Pembahasan`,` Lengkap dengan Pembahasan`,`: Latihan Soal dan Pembahasan Lengkap`,` untuk Persiapan Seleksi${C}`,`${C}`]),
    md:X([`Latihan ${f} dengan pembahasan lengkap.`,`Kerjakan ${f} dan pelajari pembahasannya.`,`Asah kemampuanmu lewat ${f}.`],[` Pahami pola soalnya, evaluasi jawabanmu, dan tingkatkan kesiapan menghadapi seleksi${C}.`,` Pahami pola soalnya dan evaluasi jawabanmu untuk persiapan seleksi${C}.`,` Evaluasi jawabanmu dan tingkatkan kesiapan menghadapi seleksi${C}.`,` Pelajari pembahasan tiap soal untuk persiapan seleksi${C} yang lebih matang.`,` Pahami pola soal, evaluasi jawaban, dan tingkatkan kesiapanmu menghadapi seleksi${C} dengan latihan yang terarah.`,` Cocok untuk persiapan seleksi${C}.`]),
    ds:`Latih kemampuanmu melalui ${f}. Pelajari pembahasannya untuk persiapan seleksi${C} yang lebih matang.`};
  if(tab==='tryout') return {
    mt:X([`${F}`,`Ikuti ${F}`],[` Online: Simulasi, Skor, dan Pembahasan`,` Online dengan Skor dan Pembahasan${C}`,` Online dan Pembahasan${C}`,`: Simulasi Online dan Pembahasan Lengkap`,` Online Lengkap dengan Pembahasan`,` Online dan Pembahasan`,`: Simulasi Online${C}`,` Online${C}`,` Online`]),
    md:X([`Kerjakan ${f} secara online, lihat skormu, dan pelajari pembahasan tiap soal.`,`Ikuti ${f} secara online dan lihat skormu.`,`Kerjakan ${f} secara online.`],[` Ukur kesiapanmu menghadapi seleksi${C}.`,` Ukur kesiapanmu sebelum menghadapi seleksi${C} yang sebenarnya.`,` Pelajari pembahasan tiap soal untuk mengukur kesiapan seleksi${C}.`,` Lihat skor dan pelajari pembahasannya untuk persiapan seleksi${C} yang lebih matang.`,` Gunakan hasilnya untuk mengukur kesiapanmu menghadapi seleksi${C}.`]),
    ds:`Kerjakan ${f} untuk mengukur kesiapanmu. Lihat skor dan pelajari pembahasannya sebelum seleksi${C}.`};
  return {
    mt:X([`${F}`,`Pelajari ${F}`],[`: Ringkasan dan Panduan Belajar`,` untuk Persiapan${C}`,` untuk Persiapan Seleksi${C}`,`: Panduan Belajar Lengkap`,` Lengkap untuk Persiapan Seleksi`,`: Panduan Belajar`,`${C}`,``]),
    md:X([`Pelajari ${f} secara terarah.`,`Pahami ${f} lewat penjelasan yang terarah.`,`Pelajari ${f}.`],[` Pahami konsep penting dan strategi pengerjaannya untuk persiapan seleksi${C} yang lebih matang.`,` Pahami konsep penting dan strategi pengerjaan soal untuk persiapan seleksi${C}.`,` Kuasai konsep pentingnya sebelum menghadapi seleksi${C}.`,` Pahami konsep penting, contoh, dan strategi pengerjaannya agar lebih siap menghadapi seleksi${C}.`,` Pahami konsep penting dan strategi pengerjaannya agar lebih siap menghadapi seleksi${C} dengan percaya diri.`]),
    ds:`Pelajari ${f} secara terarah sebagai bekal persiapan seleksi${C}.`};
}
function buildSeo(tab,app,F,S0,L0,cur){
  cur=cur||{};
  const pairs=[[S0,F],[L0,F],[stripYear(S0),stripYear(F)],[stripYear(L0),stripYear(F)]].sort((a,b)=>String(b[0]).length-String(a[0]).length);
  const T=tpl(tab,F,app); const [mtMin,mtMax]=tab==='course'?[45,60]:[60,70];
  const fy=norm(stripYear(F));
  const yF=(String(F).match(/\b(19|20)\d{2}\b/)||[])[0], y0=(String(S0).match(/\b(19|20)\d{2}\b/)||String(L0).match(/\b(19|20)\d{2}\b/)||[])[0];
  const yfix=t=>(yF&&y0&&yF!==y0)?String(t||'').replace(new RegExp('\\b'+y0+'\\b','g'),yF):t;
  const fix=(cur0,opts,min,max)=>{
    const r=swap(yfix(cur0),pairs); if(yF&&y0&&yF!==y0&&String(cur0||'').includes(y0)) r.hit=true;
    const good=r.t && norm(r.t).includes(fy) && len(r.t)>=min && len(r.t)<=max;
    if(good) return {v:r.t,src:r.hit?'ganti':'tetap'};
    const p=pick(opts,min,max); return {v:p,src:'baru'};
  };
  const mt=fix(cur.seo_title,T.mt,mtMin,mtMax);
  const md=fix(cur.seo_meta_description,T.md,130,150);
  const dr=swap(yfix(cur.seo_description),pairs); if(yF&&y0&&yF!==y0&&String(cur.seo_description||'').includes(y0)) dr.hit=true;
  const ds=(dr.t&&norm(dr.t).includes(fy))?{v:dr.t,src:dr.hit?'ganti':'tetap'}:{v:T.ds,src:'baru'};
  const K0=String(cur.seo_keyword||'');
  let kw = (K0 && norm(K0)===norm(S0)) ? F : stripYear(F);
  if(K0 && K0===K0.toLowerCase()) kw=kw.toLowerCase();
  return {seo:{seo_name:F,seo_title:mt.v,seo_description:ds.v,seo_path_url:slugify(F),seo_meta_description:md.v,seo_keyword:kw},src:{mt:mt.src,md:md.src,ds:ds.src}};
}
function plan(REK,REV,FB,LIVE){
  const TABMAP={tryout:'Tryout',latsol:'Latsol',course:'Course'};
  const byAT={}; REK.forEach(p=>{ const k=p.app+'|'+p.tab; (byAT[k]=byAT[k]||[]).push(p); });
  const used={}; const out=[];
  for(const L of LIVE){
    const T=TABMAP[L.tab]; const cands=byAT[L.app+'|'+T]||[]; const S0=(L.seo&&L.seo.seo_name)||'';
    const nl=norm(L.label), ns=norm(S0);
    let p=null, how='';
    for(const f of ['base','s3','seo','s2','s4','s1']){
      const m=cands.filter(c=>c[f]&&norm(c[f])===nl && !used[c.key]);
      if(m.length===1){p=m[0];how='label='+f;break;}
      if(m.length>1){ const byId=m.find(c=>String(c.id)===String(L.mid)); if(byId){p=byId;how='label='+f+'+id';break;} }
    }
    if(!p && ns) for(const f of ['seo','s4','base']){ const m=cands.filter(c=>c[f]&&norm(c[f])===ns&&!used[c.key]); if(m.length===1){p=m[0];how='seo='+f;break;} }
    // perubahan tim produk 30/11 (nama di aplikasi sudah berubah)
    let urgName=null; for(const [k,v] of Object.entries(URG30)){ if(L.app==='jadiasn'&&T===k.split('~')[1]&&norm(v)===nl){ urgName=v; if(!p){ p=REK.find(x=>x.key===k)&&!used[k]?REK.find(x=>x.key===k):null; how='urgent'; } } }
    const base={app:L.app,tab:L.tab,card_id:String(L.mid),nama_before:L.label,seo_before:L.seo,kat_before:{name:L.label}};
    if(!p){ out.push({...base,key:`${L.app}~${T}~m${L.mid}`,nama_final:L.label,dasar:'tidak_ada',status:'lewat',pesan:'Tidak ada di rekap 19–20/11 (card baru atau sudah diganti tim). Tidak diubah.',seo_after:null,kat_after:null}); continue; }
    used[p.key]=1;
    let f=final30(p,REV,FB);
    if(urgName){ f={d:'urgent',name:urgName,note:'Perubahan tim produk 30/11'}; }
    const row={...base,key:p.key,nama_final:f.name,dasar:f.d};
    if(f.d==='dibahas'){ out.push({...row,status:'lewat',pesan:'Masih dibahas: '+f.note,seo_after:null,kat_after:null}); continue; }
    if(f.d==='belum'){ out.push({...row,status:'lewat',pesan:'Belum ditinjau tim Academy. Dilewati dulu sampai dibahas.',seo_after:null,kat_after:null}); continue; }
    if(f.d==='tetap'){ out.push({...row,nama_final:L.label,status:'lewat',pesan:f.note+'. Nama tetap.',seo_after:null,kat_after:null}); continue; }
    if(!urgName && norm(p.base)!==nl && norm(f.name)!==nl){ out.push({...row,status:'lewat',pesan:`Nama di aplikasi sudah berubah setelah 19/11 (dulu "${p.base}"). Perlu dicek sebelum diubah.`,seo_after:null,kat_after:null}); continue; }
    const F=f.name;
    if(!(L.seo&&L.seo._skip) && !S0 && nl===norm(F) && ['belum','sesuai'].includes(f.d)){ out.push({...row,status:'lewat',pesan:'Data SEO masih kosong dan belum ada usulan nama sesuai rumus. Tidak diubah.',seo_after:null,kat_after:null}); continue; }
    if(((L.seo&&L.seo._skip)||norm(S0)===norm(F)) && nl===norm(F) && !(urgName&&URGSEO[F])){ out.push({...row,status:'sesuai',pesan:'Nama aplikasi dan Data SEO sudah sesuai nama final.',seo_after:L.seo,kat_after:{name:L.label}}); continue; }
    let b;
    if(urgName&&URGSEO[F]) b={seo:URGSEO[F],src:{mt:'30/11',md:'30/11',ds:'30/11'}};
    else b=buildSeo(L.tab,L.app,F,S0||L.label,L.label,L.seo);
    out.push({...row,status:'rencana',pesan:[f.note,`isian: title ${b.src.mt}, meta ${b.src.md}, deskripsi ${b.src.ds}`].join(' · '),seo_after:b.seo,kat_after:{name:F,description:b.seo.seo_description}});
  }
  // cek slug bentrok di aplikasi yang sama
  const slugOwner={};
  out.forEach(r=>{ const s=(r.seo_after&&r.seo_after.seo_path_url)||(r.seo_before&&r.seo_before.seo_path_url); if(!s) return; const k=r.app+'|'+s; (slugOwner[k]=slugOwner[k]||[]).push(r); });
  Object.values(slugOwner).forEach(arr=>{ if(arr.length<2) return; arr.filter(r=>r.status==='rencana').forEach((r,i)=>{ if(i===0&&arr.filter(x=>x.status!=='rencana').length===0) return; r.seo_after={...r.seo_after,seo_path_url:r.seo_after.seo_path_url+'-'+r.card_id}; r.pesan+=' · slug ditambah ID karena bentrok'; }); });
  // nama kembar di aplikasi+tab
  const nameOwner={};
  out.forEach(r=>{ const n=r.status==='rencana'?r.nama_final:r.nama_before; const k=r.app+'|'+r.tab+'|'+norm(n); (nameOwner[k]=nameOwner[k]||[]).push(r); });
  Object.values(nameOwner).forEach(arr=>{ if(arr.length<2) return; arr.forEach(r=>{ if(r.status==='rencana'){ r.status='lewat'; r.pesan='Nama final kembar dengan card lain ('+arr.filter(x=>x!==r).map(x=>'#'+x.card_id).join(', ')+'). Perlu pembeda, tidak diubah.'; r.seo_after=null; r.kat_after=null; } }); });
  return out;
}
return {plan,final30,buildSeo,slugify,len};
}
(function(){
const K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwbWd4anZ4c2xodnVmbXNncGF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxNTQ5MTIsImV4cCI6MjExMDczMDkxMn0.fH9uR6NI8JIfRKPOw_APwY_G2Q9Y-7pDPWpuWG2x5qk';
const SB='https://zpmgxjvxslhvufmsgpav.supabase.co/rest/v1/';
const H={apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json','x-run':'v2'};
const REKURL='https://markaz-seo-recap.vercel.app/data/rekap.json';
const norm=s=>String(s||'').toLowerCase().replace(/\s+-\s+/g,' ').replace(/\s+/g,' ').trim();
const tick=()=>Promise.resolve();
const all=async(path)=>{ let out=[],from=0; for(;;){ const r=await fetch(SB+path,{headers:{...H,Range:`${from}-${from+999}`}}); const j=await r.json(); if(!Array.isArray(j)) throw new Error(JSON.stringify(j).slice(0,200)); out=out.concat(j); if(j.length<1000) break; from+=1000; } return out; };
const patch=(key,body)=>fetch(SB+'perubahan3011?key=eq.'+encodeURIComponent(key),{method:'PATCH',headers:{...H,Prefer:'return=minimal'},body:JSON.stringify({...body,updated_at:new Date().toISOString()})});
const comp=(fp,w=window)=>{ const LW=w.Livewire; if(!LW) return null; const c=LW.all().map(x=>x.__instance||x).find(i=>i.fingerprint&&i.fingerprint.name===fp); return c?LW.find(c.id):null; };
const S=window.__T=window.__T||{};
const F6=['seo_name','seo_title','seo_description','seo_path_url','seo_meta_description','seo_keyword'];
async function selectItem(W,ik){ for(let a=0;a<4;a++){ await W.call('selectItem',ik); await tick(); if(W.__instance.data.selectedKey===ik) return true; } return false; }
async function read(APP,w=window){
  const st=S.read={app:APP,phase:'start',done:0,total:0,err:[]};
  try{
    const W=comp('content.v2.setting-seo-main',w); if(!W) throw new Error('bukan halaman Data SEO');
    const REK=(await (await fetch(REKURL)).json()).filter(p=>p.app===APP);
    const skipRead=(tab,label)=>{ const T={tryout:'Tryout',latsol:'Latsol',course:'Course'}[tab]; const m=REK.filter(p=>p.tab===T&&norm(p.base)===norm(label)); return m.length===1&&!m[0].rr&&norm(m[0].seo)===norm(label); };
    const rows=[];
    for(const tab of ['tryout','latsol','course']){
      st.phase=tab; await W.call('setTab',tab); await tick();
      const items=[...w.document.querySelectorAll('[wire\\:click^="selectItem("]')].map(e=>({k:e.getAttribute('wire:click').match(/'(.*)'/)[1],t:e.innerText.replace(/\s+/g,' ').trim().replace(/\s*(Aktif|Nonaktif|Draft|Tidak Aktif)$/,'')})).filter(x=>/^(category|course):/.test(x.k));
      st.total+=items.length;
      for(const it of items){
        const mid=it.k.split(':')[1]; let seo=null;
        if(skipRead(tab,it.t)) seo={seo_name:it.t,_skip:true};
        else if(await selectItem(W,it.k)) seo=JSON.parse(JSON.stringify(W.__instance.data.seo||{}));
        else st.err.push(it.k);
        rows.push({mkey:APP+'~'+tab+'~'+mid,app:APP,tab,mid,label:it.t,seo,read_at:new Date().toISOString()});
        st.done++;
      }
    }
    st.phase='upload';
    for(let i=0;i<rows.length;i+=200){ const r=await fetch(SB+'live3011?on_conflict=mkey',{method:'POST',headers:{...H,Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(rows.slice(i,i+200))}); if(!r.ok) st.err.push('upload '+r.status+' '+(await r.text()).slice(0,200)); }
    st.phase='done'; st.n=rows.length;
  }catch(e){ st.phase='error'; st.err.push(String(e&&e.stack||e).slice(0,300)); }
}
async function runPlan(APPS){
  const st=S.plan={apps:APPS,phase:'start'};
  try{
    const P=makePlanner();
    const REK=await (await fetch(REKURL)).json();
    const REV={}; (await all('review?select=key,status,nama_revisi,catatan')).forEach(r=>REV[r.key]={status:r.status,nama:r.nama_revisi||'',catatan:r.catatan||''});
    const FB={}; (await all('seo_feedback?select=key,feedback')).forEach(r=>FB[r.key]=r.feedback);
    const appq='('+APPS.join(',')+')';
    const LIVE=await all('live3011?select=*&app=in.'+appq+'&order=mkey');
    const done=new Set((await all('perubahan3011?select=key,status&app=in.'+appq)).filter(r=>!['rencana','lewat','sesuai'].includes(r.status)).map(r=>r.key));
    const rows=P.plan(REK.filter(p=>APPS.includes(p.app)),REV,FB,LIVE).filter(r=>!done.has(r.key)).map(r=>({...r,updated_at:new Date().toISOString()}));
    for(let i=0;i<rows.length;i+=200){ const r=await fetch(SB+'perubahan3011?on_conflict=key',{method:'POST',headers:{...H,Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(rows.slice(i,i+200))}); if(!r.ok) throw new Error('ERR '+r.status+' '+(await r.text()).slice(0,300)); }
    const c={}; rows.forEach(r=>c[r.status+'/'+r.dasar]=(c[r.status+'/'+r.dasar]||0)+1);
    Object.assign(st,{phase:'done',live:LIVE.length,rows:rows.length,skipDone:done.size,c});
  }catch(e){ st.phase='error'; st.err=String(e&&e.stack||e).slice(0,300); }
}
async function execSeo(APP,ONLY,w=window){
  const st=S.seo={app:APP,phase:'load',done:0,ok:0,fail:0,total:0,err:[]};
  try{
    let rows=await all('perubahan3011?select=key,tab,card_id,seo_after,status,pesan&app=eq.'+APP+'&status=eq.rencana');
    if(ONLY) rows=rows.filter(r=>ONLY.includes(r.key));
    st.total=rows.length; rows.sort((a,b)=>a.tab.localeCompare(b.tab));
    const W=comp('content.v2.setting-seo-main',w); if(!W) throw new Error('bukan halaman Data SEO');
    let curTab='';
    for(const r of rows){
      if(S.stop) { st.phase='stopped'; return; }
      st.phase=r.key; const ik=(r.tab==='course'?'course:':'category:')+r.card_id;
      try{
        if(curTab!==r.tab){ await W.call('setTab',r.tab); await tick(); curTab=r.tab; }
        if(!await selectItem(W,ik)) throw new Error('card tidak bisa dipilih');
        const before=JSON.parse(JSON.stringify(W.__instance.data.seo||{}));
        for(const f of F6){ W.set('seo.'+f, r.seo_after[f]??'', true); }
        await W.call('save'); await tick();
        let got=W.__instance.data.seo||{};
        let diff=F6.filter(f=>String(got[f]??'')!==String(r.seo_after[f]??''));
        if(diff.length){ await selectItem(W,ik); got=W.__instance.data.seo||{}; diff=F6.filter(f=>String(got[f]??'')!==String(r.seo_after[f]??'')); }
        if(diff.length){ st.fail++; await patch(r.key,{status:'gagal',pesan:'Data SEO tidak tersimpan: '+diff.join(', '),seo_before:before}); }
        else { st.ok++; await patch(r.key,{status:'seo_ok',seo_before:before,pesan:String(r.pesan||'').split(' · ')[0]}); }
      }catch(e){ st.fail++; st.err.push(r.key+': '+String(e.message||e)); await patch(r.key,{status:'gagal',pesan:'Data SEO: '+String(e.message||e)}); }
      st.done++;
    }
    st.phase='done';
  }catch(e){ st.phase='error'; st.err.push(String(e&&e.stack||e).slice(0,300)); }
}
async function execKat(APP,KIND,ONLY,w=window){
  const st=S.kat={app:APP,kind:KIND,phase:'load',done:0,ok:0,fail:0,total:0,err:[]};
  try{
    const tabs=KIND==='course'?'(course)':'(tryout,latsol)';
    let rows=await all('perubahan3011?select=key,tab,card_id,kat_after,status&app=eq.'+APP+'&status=eq.seo_ok&tab=in.'+tabs);
    if(ONLY) rows=rows.filter(r=>ONLY.includes(r.key));
    st.total=rows.length;
    const M=comp(KIND==='course'?'course.v2.course-list-main':'tryout.v2.category-list-main',w); if(!M) throw new Error('halaman salah');
    const open=KIND==='course'?'showForm':'openForm', save=KIND==='course'?'update':'saveForm', obj=KIND==='course'?'table':'catForm';
    for(const r of rows){
      if(S.stop) { st.phase='stopped'; return; }
      st.phase=r.key;
      try{
        const id=Number(r.card_id);
        await M.call(open,id); await tick();
        if(String(M.__instance.data.editId)!==String(id)){ await M.call(open,id); await tick(); if(String(M.__instance.data.editId)!==String(id)) throw new Error('form tidak terbuka'); }
        const cur=M.__instance.data[obj]||{}; const before={name:cur.name,description:cur.description};
        const want={name:r.kat_after.name,description:r.kat_after.description};
        for(const f of ['name','description']){ M.set(obj+'.'+f, want[f], true); }
        await M.call(save); await tick();
        const errs=Object.keys((M.__instance.serverMemo&&M.__instance.serverMemo.errors)||{});
        const diff=errs.length?errs:[];
        if(diff.length){ st.fail++; await patch(r.key,{status:'gagal',pesan:(KIND==='course'?'Data Course':'Data Kategori')+' tidak tersimpan: '+diff.join(', '),kat_before:before}); }
        else { st.ok++; await patch(r.key,{status:'berhasil',kat_before:before,kat_after:want}); }
      }catch(e){ st.fail++; st.err.push(r.key+': '+String(e.message||e)); await patch(r.key,{status:'gagal',pesan:(KIND==='course'?'Data Course: ':'Data Kategori: ')+String(e.message||e)}); }
      st.done++;
    }
    st.phase='done';
  }catch(e){ st.phase='error'; st.err.push(String(e&&e.stack||e).slice(0,300)); }
}
async function restore(APP,KEYS,w=window){
  const st=S.rest={app:APP,ok:0,fail:0,err:[]};
  const rows=(await all('perubahan3011?select=key,tab,card_id,seo_before&app=eq.'+APP)).filter(r=>KEYS.includes(r.key));
  const W=comp('content.v2.setting-seo-main',w); if(!W) throw new Error('bukan halaman Data SEO');
  let curTab='';
  for(const r of rows){
    const ik=(r.tab==='course'?'course:':'category:')+r.card_id;
    try{
      if(curTab!==r.tab){ await W.call('setTab',r.tab); await tick(); curTab=r.tab; }
      if(!await selectItem(W,ik)) throw new Error('card tidak bisa dipilih');
      const b=r.seo_before||{};
      for(const f of F6){ W.set('seo.'+f, (b._skip?null:b[f])??'', true); }
      await W.call('save'); await tick();
      const got=W.__instance.data.seo||{}; const bad=F6.filter(f=>String(got[f]??'')!==String((b[f])??''));
      if(bad.length){ st.fail++; st.err.push(r.key+':'+bad.join(',')); } else st.ok++;
    }catch(e){ st.fail++; st.err.push(r.key+': '+String(e.message||e)); }
  }
}
async function verify(APP,w){
  const st=S.ver={app:APP,ok:0,bad:0};
  const W=comp('content.v2.setting-seo-main',w); if(!W) throw new Error('verifikasi: bukan halaman Data SEO');
  const rows=await all('perubahan3011?select=key,tab,card_id,nama_final,status&app=eq.'+APP+'&status=in.(berhasil,seo_ok)');
  const lab={};
  for(const tab of ['tryout','latsol','course']){ await W.call('setTab',tab); await tick(); w.document.querySelectorAll('[wire\\:click^="selectItem("]').forEach(e=>{ const k=e.getAttribute('wire:click').match(/'(.*)'/)[1]; lab[tab+':'+k.split(':')[1]]=e.innerText.replace(/\s+/g,' ').trim().replace(/\s*(Aktif|Nonaktif|Draft|Tidak Aktif)$/,''); }); }
  for(const r of rows){ const l=lab[r.tab+':'+r.card_id]; if(r.status==='berhasil'&&l!==undefined&&norm(l)!==norm(r.nama_final)){ st.bad++; await patch(r.key,{status:'gagal',pesan:'Cek akhir: nama di aplikasi masih "'+l+'"'}); } else st.ok++; }
}
const PCODE={'toefl-academy':'toefl academy'};
function frame(url){ return new Promise((res,rej)=>{ const f=document.createElement('iframe'); f.style.cssText='position:fixed;right:0;bottom:0;width:900px;height:600px;opacity:0.02;pointer-events:none;z-index:-1'; f.src=url; let done=false; const t=setTimeout(()=>{ if(!done){ done=true; rej(new Error('iframe timeout '+url)); } },120000); f.onload=async()=>{ for(let i=0;i<120;i++){ if(f.contentWindow&&f.contentWindow.Livewire&&f.contentWindow.Livewire.all().length) break; await new Promise(r=>setTimeout(r,500)); } if(!done){ done=true; clearTimeout(t); res(f); } }; document.body.appendChild(f); }); }
async function pipeline(APPS,opt={}){
  const P=S.pipe={apps:APPS,i:0,app:'',step:'',log:[],phase:'run'};
  try{
    for(const app of APPS){
      if(S.stop){ P.phase='stopped'; return; }
      P.app=app; const code=encodeURIComponent(PCODE[app]||app);
      let f;
      try{
      if(!opt.skipRead){ P.step='baca'; f=await frame('/content/v2/setting-seo?p='+code); await read(app,f.contentWindow); P.log.push(app+' baca '+(S.read.n||0)+' err '+S.read.err.length); if(S.read.phase!=='done'){ f.remove(); throw new Error('baca gagal '+app+': '+S.read.err.join(';').slice(0,200)); } }
      P.step='rencana'; await runPlan([app]); P.log.push(app+' rencana '+JSON.stringify(S.plan.c||S.plan.err));
      if(!f){ f=await frame('/content/v2/setting-seo?p='+code); }
      P.step='data seo'; await execSeo(app,null,f.contentWindow); P.log.push(app+' seo ok '+S.seo.ok+' gagal '+S.seo.fail); f.remove();
      if(S.stop){ P.phase='stopped'; return; }
      P.step='kategori'; f=await frame('/tryout/v2/category?p='+code); await execKat(app,'kategori',null,f.contentWindow); P.log.push(app+' kategori ok '+S.kat.ok+' gagal '+S.kat.fail); f.remove();
      if(S.stop){ P.phase='stopped'; return; }
      P.step='course'; f=await frame('/course/v2/courses?p='+code); await execKat(app,'course',null,f.contentWindow); P.log.push(app+' course ok '+S.kat.ok+' gagal '+S.kat.fail); f.remove();
      P.step='cek akhir'; f=await frame('/content/v2/setting-seo?p='+code); await verify(app,f.contentWindow); P.log.push(app+' cek ok '+S.ver.ok+' beda '+S.ver.bad); f.remove();
      }catch(e){ P.log.push(app+' ERROR '+String(e&&e.message||e).slice(0,200)); try{ document.querySelectorAll('iframe').forEach(x=>x.remove()); }catch(_){} }
      P.i++;
    }
    P.phase='done';
  }catch(e){ P.phase='error'; P.log.push(String(e&&e.message||e).slice(0,300)); }
}
window.TOOL={read,runPlan,execSeo,execKat,pipeline,restore,frame,verify,state:()=>JSON.stringify({pipe:S.pipe&&{...S.pipe,log:S.pipe.log.slice(-6)},read:S.read&&{...S.read,err:S.read.err.slice(-3)},rest:S.rest,ver:S.ver,seo:S.seo&&{...S.seo,err:S.seo.err.slice(-3)},kat:S.kat&&{...S.kat,err:S.kat.err.slice(-3)}})};
})();
