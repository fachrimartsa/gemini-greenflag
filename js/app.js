(()=>{
/* ===== UBAH DI SINI ===== */
const CONFIG={
  wa:'',   // nomor WA kamu, format 628xxxxxxxxxx (kalau kosong, penerima memilih kontaknya sendiri)
  // template pesan WhatsApp (\n = baris baru). Naca tinggal tekan kirim.
  pesan:'Halo Fachri! 👋\n\nSaya bersedia mengosongkan jadwal saya pada tanggal 18-20 Desember 😌\n\nJadi, kita ke Bandung kapan berangkatnya? Kabarin detailnya ya! 💛'
};
/* ======================== */
const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),page=document.body.dataset.page;
const clean=document.body.classList.contains('clean');
const order=['index','ujian','hasil','game','amplop','final'],idx=order.indexOf(page);

/* ---------- kunci langkah: tidak bisa loncat halaman ---------- */
const ss={get(){try{return +sessionStorage.getItem('step')||0}catch(e){return null}},set(v){try{sessionStorage.setItem('step',v)}catch(e){}}};
const unlock=n=>{const c=ss.get();if(c!==null&&n>c)ss.set(n)};
const cur=ss.get();if(cur!==null&&idx>cur){location.replace('index.html');return}
const nav=u=>{document.body.classList.add('out');setTimeout(()=>location.href=u,300)};
addEventListener('pageshow',()=>document.body.classList.remove('out'));
document.querySelectorAll('.dots span').forEach((el,i)=>el.classList.toggle('on',i===idx));

/* ---------- efek latar ---------- */
const cv=document.createElement('canvas');cv.id='fx';document.body.prepend(cv);
const ctx=cv.getContext('2d');let W,H,dpr;const snow=[],fl=[],bits=[];
function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  snow.length=0;for(let i=0;i<Math.min(120,W/8);i++)snow.push({x:R(0,W),y:R(0,H),r:R(1.5,3.6),s:R(20,60),p:R(0,6.3),w:R(.5,1.5),c:i%3?'#fff':'#ffe14d'});
  fl.length=0;for(let i=0;i<12;i++)fl.push({x:R(0,W),y:R(0,H),s:R(16,32),v:R(15,40),p:R(0,6.3),c:['💗','💛','🖤'][i%3]})}
size();addEventListener('resize',size);
const CH=['💗','💛','🖤','✨','🎀','⭐'];
function burst(x,y,n=16,spd=260){if(clean)return;for(let i=0;i<n;i++){const a=R(0,6.283),v=R(.3,1)*spd;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:240,l:0,m:R(.9,1.6),s:R(14,28),c:CH[Math.floor(R(0,CH.length))]})}}
let last=performance.now();
function loop(n){const dt=Math.min((n-last)/1000,.05);last=n;ctx.clearRect(0,0,W,H);
  for(const s of snow){ctx.fillStyle=s.c;s.y+=s.s*dt;s.x+=Math.sin(n/1000*s.w+s.p)*14*dt;if(s.y>H+5){s.y=-5;s.x=R(0,W)}ctx.globalAlpha=.5+s.r/8;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(const h of fl){h.y-=h.v*dt;h.x+=Math.sin(n/900+h.p)*12*dt;if(h.y<-30){h.y=H+30;h.x=R(0,W)}ctx.globalAlpha=.4;ctx.font=h.s+'px serif';ctx.fillText(h.c,h.x,h.y)}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.l+=dt;if(b.l>b.m){bits.splice(i,1);continue}b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;ctx.globalAlpha=1-b.l/b.m;ctx.font=b.s+'px serif';ctx.fillText(b.c,b.x,b.y)}
  ctx.globalAlpha=1;requestAnimationFrame(loop)}
if(!clean){requestAnimationFrame(loop);
  addEventListener('pointerdown',e=>burst(e.clientX,e.clientY,12));
  let lx=0,ly=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!e.buttons)return;
    if(Math.hypot(e.clientX-lx,e.clientY-ly)>22){lx=e.clientX;ly=e.clientY;bits.push({x:lx,y:ly,vx:R(-20,20),vy:R(-30,0),g:40,l:0,m:.8,s:R(10,16),c:'✨'})}});
  /* bunting */
  const lt=document.createElement('div');lt.className='lights';const cols=['#ff4d94','#ffe14d','#1a1a1a','#ffffff'];
  for(let i=0;i<Math.floor(innerWidth/44)+2;i++){const b=document.createElement('i');b.style.cssText=`--c:${cols[i%4]};--d:${((i*.37)%2.2).toFixed(2)}s`;lt.appendChild(b)}
  document.body.appendChild(lt);
  /* maskot */
  const mc=document.createElement('button');mc.className='mascot';mc.setAttribute('aria-label','Maskot ayam');mc.innerHTML='🐥<span class="say"></span>';document.body.appendChild(mc);
  const sayEl=mc.querySelector('.say'),PH=['Piyo~ semangat! 💛','Jangan panik ya 🐥','Pelan-pelan aja 🎀','Aku nemenin kok 🤗'];let pi=0,mt;
  window.say=t=>{sayEl.textContent=t;mc.classList.add('talk');clearTimeout(mt);mt=setTimeout(()=>mc.classList.remove('talk'),2400)};
  mc.onclick=()=>{say(PH[pi++%PH.length]);const r=mc.getBoundingClientRect();burst(r.left+24,r.top,14,240)};
}
const say=t=>window.say&&window.say(t);

/* ---------- 1. syarat & ketentuan ---------- */
if(page==='index'){
  const cbs=[...document.querySelectorAll('.chk input')],go=$('#go'),lock=$('#lock');
  const upd=()=>{const ok=cbs.every(c=>c.checked);go.disabled=!ok;
    lock.textContent=ok?'🔓 Semua syarat terpenuhi. Silakan lanjut!':'🔒 Tombol lanjut baru aktif setelah semua checklist diisi.';return ok};
  cbs.forEach(c=>c.addEventListener('change',()=>{if(c.checked){const r=c.getBoundingClientRect();burst(r.left+14,r.top+14,8,180)}if(upd())say('Mantap, lanjut! 💛')}));
  go.onclick=()=>{if(!upd())return;unlock(1);nav('ujian.html')};
}

/* ---------- 2. ujian kelayakan ---------- */
if(page==='ujian'){
  const Q=[
    {q:'Apa Makanan Favorit Kamu?',o:['Wingz O Wingz','Ayam Serundeng','Ayam Kremes'],other:1},
    {q:'Apa Warna Favorit Kamu?',o:['Pink','Hitam','Kuning','Semua Benar']},
    {q:'Apa Yang Menarik Dari Diri Kamu?',o:['Lucu','Cantik','Pintar','Semua Benar']},
    {q:'Tingkat Kecantikan Kamu Hari Ini?',o:['Tinggi','Tinggi Banget','Sangat Tinggi','Tidak Perlu Diragukan Lagi']},
    {q:'Siapakah Gemini Paling Green Flag Yang Kamu Kenal?',o:['Fachri','Fachriii','FACHRI','Semua Benar']}];
  const box=$('#qs'),sub=$('#submit'),prog=$('#prog');
  box.innerHTML=Q.map((x,i)=>`<section class="card"><span class="tag">Pertanyaan ${i+1}</span><h3>${x.q}</h3>${x.o.map(t=>`<label class="opt"><input type="radio" name="q${i}"><span>${t}</span></label>`).join('')}${x.other?`<label class="opt"><input type="radio" name="q${i}"><span>Lainnya:</span><input class="other" type="text" maxlength="40" aria-label="Jawaban lainnya"></label>`:''}</section>`).join('');
  const upd=()=>{document.querySelectorAll('.opt').forEach(l=>l.classList.toggle('sel',l.querySelector('input[type=radio]').checked));
    const n=Q.filter((_,i)=>document.querySelector(`input[name=q${i}]:checked`)).length;
    prog.textContent=`Terjawab ${n} dari ${Q.length}`;sub.disabled=n<Q.length;if(n===Q.length)say('Tinggal submit! 💛')};
  box.addEventListener('change',e=>{upd();const l=e.target.closest('.opt');if(l){const r=l.getBoundingClientRect();burst(r.left+24,r.top+r.height/2,6,160)}});
  box.addEventListener('input',e=>{if(e.target.classList.contains('other')){e.target.closest('.opt').querySelector('input[type=radio]').checked=true;upd()}});
  upd();
  sub.onclick=()=>{unlock(2);nav('hasil.html')};
}

/* ---------- 3. hasil ujian ---------- */
if(page==='hasil'){
  const L=['Memeriksa jawaban...','Menghubungi panitia...','Menghubungi bagian validasi...','Menghubungi pihak terkait...','Jawaban ditemukan.'];
  const steps=$('#steps'),fill=$('#fill');
  const run=i=>{
    const d=document.createElement('div');d.className='ls';const last=i===L.length-1;
    d.innerHTML=`<span class="sp${last?' ok':''}">${last?'✅':''}</span><span>${L[i]}</span>`;steps.appendChild(d);
    requestAnimationFrame(()=>d.classList.add('in'));fill.style.width=((i+1)/L.length*100)+'%';
    setTimeout(()=>{
      if(last){finish();return}
      const sp=d.querySelector('.sp');sp.className='sp ok';sp.textContent='✅';run(i+1)
    },last?900:1300)};
  const finish=()=>{$('#loading').classList.add('hide');const r=$('#result');r.classList.remove('hide');r.classList.add('pop');unlock(3);say('Satu tahap lagi! 🐥')};
  run(0);
  $('#open').onclick=()=>nav('game.html');
}

/* ---------- 3b. game: anak ayam nangkep hati ---------- */
if(page==='game'){
  const gc=$('#game'),g=gc.getContext('2d'),ov=$('#ov'),ovt=$('#ovt'),start=$('#start'),stage=$('#stage');
  let GW,GH,fails=0,state='idle',items=[],pops=[],score=0,lives=3,tleft=0,spawn=0,cx=0,tx=0,bump=0,tt=0,lt=0,p;
  const keys={},clampX=v=>Math.max(24,Math.min(GW-24,v));
  const P=()=>({sp:Math.max(.55,Math.pow(.88,fails)),bad:[.28,.18,.1,0][Math.min(fails,3)],hw:32*(1+.12*fails),time:30+5*fails,target:[10,10,8,8,7][Math.min(fails,4)]});
  p=P();
  const hud=()=>{$('#sc').textContent=`💗 ${score}/${p.target}`;$('#lv').textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives);$('#tm').textContent='⏱ '+Math.max(0,Math.ceil(tleft))};
  const fit=()=>{const r=gc.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);GW=r.width;GH=r.height;gc.width=GW*d;gc.height=GH*d;g.setTransform(d,0,0,d,0,0);cx=tx=clampX(cx||GW/2);draw()};
  function draw(){
    g.clearRect(0,0,GW,GH);g.fillStyle='#fffbe0';g.fillRect(0,0,GW,GH);
    g.fillStyle='rgba(255,126,182,.2)';for(let x=14;x<GW;x+=28)for(let y=14;y<GH;y+=28){g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}
    g.fillStyle='#ffe14d';g.fillRect(0,GH-16,GW,16);g.fillStyle='#1a1a1a';g.fillRect(0,GH-16,GW,3);
    g.textAlign='center';g.textBaseline='middle';
    for(const it of items){g.save();g.translate(it.x+Math.sin(tt*2+it.ph)*6,it.y);g.rotate(Math.sin(tt*3+it.ph)*.3);g.font=it.s+'px serif';g.fillText(it.type==='b'?'🖤':it.type==='y'?'💛':'💗',0,0);g.restore()}
    g.save();g.translate(cx,GH-42);g.scale(1+bump*.16,1-bump*.14);g.font='48px serif';g.fillText('🐥',0,0);g.restore();
    for(const o of pops){g.globalAlpha=1-o.t;g.font='600 16px DM Sans,sans-serif';g.fillStyle='#1a1a1a';g.fillText(o.txt,o.x,o.y-o.t*40);g.globalAlpha=1}
  }
  function begin(){p=P();score=0;lives=3;tleft=p.time;items=[];pops=[];spawn=.3;cx=tx=GW/2;state='play';ov.classList.add('hide');hud();lt=performance.now();requestAnimationFrame(tick)}
  function tick(n){
    if(state!=='play')return;
    const dt=Math.min((n-lt)/1000,.05);lt=n;tt+=dt;
    if(keys.ArrowLeft)tx=clampX(tx-GW*1.1*dt);if(keys.ArrowRight)tx=clampX(tx+GW*1.1*dt);
    cx+=(tx-cx)*Math.min(1,dt*14);bump=Math.max(0,bump-dt*4);tleft-=dt;spawn-=dt;
    if(spawn<=0){spawn=R(.55,.8);const r=Math.random();items.push({x:R(24,GW-24),y:-30,vy:GH*R(.4,.6)*p.sp,type:r<p.bad?'b':r<p.bad+.5?'h':'y',s:R(30,38),ph:R(0,6.3)})}
    for(let i=items.length-1;i>=0;i--){const it=items[i];it.y+=it.vy*dt;const ix=it.x+Math.sin(tt*2+it.ph)*6;
      if(it.y>GH-78&&it.y<GH-28&&Math.abs(ix-cx)<p.hw+it.s*.3){items.splice(i,1);
        if(it.type==='b'){lives--;pops.push({x:ix,y:it.y,t:0,txt:'-1 💔'});stage.classList.remove('shake');void stage.offsetWidth;stage.classList.add('shake')}
        else{score++;bump=1;pops.push({x:ix,y:it.y,t:0,txt:'+1 💗'})}
        hud()}
      else if(it.y>GH+40)items.splice(i,1)}
    for(let i=pops.length-1;i>=0;i--){pops[i].t+=dt*1.6;if(pops[i].t>=1)pops.splice(i,1)}
    hud();draw();
    if(score>=p.target)return win();
    if(lives<=0)return lose('Terlalu banyak hati hitam 🖤 tertangkap.');
    if(tleft<=0)return lose('Waktu verifikasi habis ⏱.');
    requestAnimationFrame(tick);
  }
  const LOSE=['Verifikasi gagal. Sistem meminta Anda mencoba kembali 😌','Hasil belum memenuhi standar panitia. Silakan ulangi 🧐','Sedikit lagi! Panitia menunggu percobaan berikutnya 💛','Sistem mencatat usaha Anda. Mohon coba sekali lagi 📝'];
  function lose(why){state='over';fails++;ovt.textContent=why+' '+LOSE[(fails-1)%LOSE.length];start.textContent='Coba Lagi';ov.classList.remove('hide');say('Piyo… ayo coba lagi 🐥');draw()}
  function win(){state='won';$('#play').classList.add('hide');const w=$('#win');w.classList.remove('hide');w.classList.add('pop');unlock(4);
    for(let i=0;i<8;i++)setTimeout(()=>burst(R(40,innerWidth-40),R(80,innerHeight*.55),30,360),i*260)}
  const move=e=>{if(state==='play')tx=clampX(e.clientX-gc.getBoundingClientRect().left)};
  gc.addEventListener('pointermove',move);gc.addEventListener('pointerdown',move);
  addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){keys[e.key]=true;if(state==='play')e.preventDefault()}});
  addEventListener('keyup',e=>{keys[e.key]=false});
  ovt.textContent='Tangkap 10 hati 💗💛 sebelum waktu habis. Hindari hati hitam 🖤!';
  start.onclick=begin;$('#open').onclick=()=>nav('amplop.html');
  fit();addEventListener('resize',()=>{if(state!=='won')fit()});
}

/* ---------- 4. isi amplop ---------- */
if(page==='amplop'){
  const env=$('#env');
  setTimeout(()=>{env.classList.add('open');const r=env.getBoundingClientRect();burst(r.left+r.width/2,r.top,20,300)},700);
  setTimeout(()=>env.classList.add('gone'),3700);
  setTimeout(()=>{env.classList.add('hide');const s=$('#surat');s.classList.remove('hide');
    s.querySelectorAll('.ln').forEach((e,i)=>e.style.setProperty('--i',i));unlock(5)},4300);
  $('#next').onclick=()=>nav('final.html');
}

/* ---------- 5. pertanyaan terakhir ---------- */
if(page==='final'){
  const wa=`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(CONFIG.pesan)}`;
  const yes=$('#yes'),no=$('#no');
  yes.onclick=()=>{yes.disabled=true;yes.textContent='Mengalihkan ke WhatsApp… 💬';setTimeout(()=>{location.href=wa},600)};
  const move=()=>{const w=no.offsetWidth,h=no.offsetHeight,W=innerWidth,H=innerHeight,r=yes.getBoundingClientRect();let x,t,good=false;
    for(let k=0;k<60&&!good;k++){x=R(12,Math.max(20,W-w-12));t=R(70,Math.max(100,H-h-30));
      good=x>r.right+30||x+w<r.left-30||t>r.bottom+30||t+h<r.top-30}
    no.style.width=w+'px';no.style.position='fixed';no.style.left=x+'px';no.style.top=t+'px'};
  no.onclick=move;
}
})();