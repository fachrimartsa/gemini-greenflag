(()=>{
/* ===== UBAH DI SINI ===== */
const CONFIG={
  nama:'Naca', pengirim:'Aku',
  wa:'',   // opsional: nomor WA kamu, format 628xxxxxxxxxx
  hari:[
    {tgl:18,emoji:'✨',judul:'Malam Lampu-Lampu',tag:'Awal yang hangat',kejutan:'Ada lampu-lampu yang cuma mau aku tunjukin ke kamu ✨',acara:['Jemput Naca 🚗','Makan malam yang cozy 🍲','Keliling lihat lampu natal 🎄']},
    {tgl:19,emoji:'🍰',judul:'Hari Santai Berdua',tag:'Pelan-pelan aja',kejutan:'Satu tempat yang udah aku simpan khusus buat kamu 🍰',acara:['Brunch & ngopi ☕','Jalan cari spot foto lucu 📸','Nonton atau main game bareng 🎬']},
    {tgl:20,emoji:'🌷',judul:'Penutup Manis',tag:'Yang paling manis',kejutan:'Kejutan kecil di akhir hari. Rahasia dulu ya 🎁',acara:['Cari dessert favorit Naca 🍨','Jalan sore sambil ngobrol 🌇','Foto berdua + kejutan kecil 🎁']}
  ]
};
/* ======================== */
const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),page=document.body.dataset.page;
const now=new Date();let Y=now.getFullYear();if(now>new Date(Y,11,21))Y++;
const dn=t=>new Date(Y,11,t).toLocaleDateString('id-ID',{weekday:'long'});
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
document.querySelectorAll('[data-nama]').forEach(e=>e.textContent=CONFIG.nama);

/* ---------- efek latar: salju, hati melayang, ledakan hati ---------- */
const cv=document.createElement('canvas');cv.id='fx';document.body.prepend(cv);
const ctx=cv.getContext('2d');let W,H,dpr;const snow=[],fl=[],bits=[];
function size(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  snow.length=0;for(let i=0;i<Math.min(120,W/8);i++)snow.push({x:R(0,W),y:R(0,H),r:R(1.5,3.6),s:R(20,60),p:R(0,6.3),w:R(.5,1.5),c:i%3?'#fff':'#ffe14d'});
  fl.length=0;for(let i=0;i<12;i++)fl.push({x:R(0,W),y:R(0,H),s:R(16,32),v:R(15,40),p:R(0,6.3),c:['💗','💛','🖤'][i%3]})}
size();addEventListener('resize',size);
const CH=['💗','💛','🖤','✨','🎀','⭐'];
function burst(x,y,n=16,spd=260){for(let i=0;i<n;i++){const a=R(0,6.283),v=R(.3,1)*spd;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:240,l:0,m:R(.9,1.6),s:R(14,28),c:CH[Math.floor(R(0,CH.length))]})}}
let last=performance.now();
function loop(n){const dt=Math.min((n-last)/1000,.05);last=n;ctx.clearRect(0,0,W,H);
  for(const s of snow){ctx.fillStyle=s.c;s.y+=s.s*dt;s.x+=Math.sin(n/1000*s.w+s.p)*14*dt;if(s.y>H+5){s.y=-5;s.x=R(0,W)}ctx.globalAlpha=.5+s.r/8;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(const h of fl){h.y-=h.v*dt;h.x+=Math.sin(n/900+h.p)*12*dt;if(h.y<-30){h.y=H+30;h.x=R(0,W)}ctx.globalAlpha=.4;ctx.font=h.s+'px serif';ctx.fillText(h.c,h.x,h.y)}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.l+=dt;if(b.l>b.m){bits.splice(i,1);continue}b.vy+=b.g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;ctx.globalAlpha=1-b.l/b.m;ctx.font=b.s+'px serif';ctx.fillText(b.c,b.x,b.y)}
  ctx.globalAlpha=1;requestAnimationFrame(loop)}
requestAnimationFrame(loop);
addEventListener('pointerdown',e=>burst(e.clientX,e.clientY,12));
let lx=0,ly=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!e.buttons)return;
  if(Math.hypot(e.clientX-lx,e.clientY-ly)>22){lx=e.clientX;ly=e.clientY;bits.push({x:lx,y:ly,vx:R(-20,20),vy:R(-30,0),g:40,l:0,m:.8,s:R(10,16),c:'✨'})}});

/* ---------- lampu natal ---------- */
const lt=document.createElement('div');lt.className='lights';
const cols=['#ff4d94','#ffe14d','#1a1a1a','#ffffff'];
for(let i=0;i<Math.floor(innerWidth/44)+2;i++){const b=document.createElement('i');b.style.cssText=`--c:${cols[i%4]};--d:${((i*.37)%2.2).toFixed(2)}s`;lt.appendChild(b)}
document.body.appendChild(lt);

/* ---------- maskot ---------- */
const mc=document.createElement('button');mc.className='mascot';mc.setAttribute('aria-label','Maskot ayam');mc.innerHTML='🐥<span class="say"></span>';document.body.appendChild(mc);
const say=mc.querySelector('.say'),PH=['Piyo~ ayo jalan! 💛','Naca imut banget 🥹','Aku ikut ya? 🐥','Senyum dong 🎀','Peluk virtual 🤗'];let pi=0,mt;
mc.onclick=()=>{say.textContent=PH[pi++%PH.length];mc.classList.add('talk');clearTimeout(mt);mt=setTimeout(()=>mc.classList.remove('talk'),2200);const r=mc.getBoundingClientRect();burst(r.left+24,r.top,14,240)};

/* ---------- transisi halaman & navigasi ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');
  if(a&&!a.target&&a.origin===location.origin&&a.pathname!==location.pathname){e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,300)}});
addEventListener('pageshow',()=>document.body.classList.remove('out'));
const order=['index','rencana','kejutan','jawab'];
document.querySelectorAll('.dots span').forEach((el,i)=>el.classList.toggle('on',i===order.indexOf(page)));

/* ---------- logika per halaman ---------- */
if(page==='index'){
  const env=$('#env'),open=()=>{if(env.classList.contains('open'))return;env.classList.add('open');
    const r=env.getBoundingClientRect();burst(r.left+r.width/2,r.top,26,320);
    setTimeout(()=>{$('#msg').classList.remove('hide');$('#msg').classList.add('pop')},900)};
  env.onclick=open;env.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
}
if(page==='rencana'){
  $('#list').innerHTML=CONFIG.hari.map(h=>`<article class="day card"><div class="badge"><b>${h.tgl}</b><span>Des</span></div><div><h3>${h.emoji} ${dn(h.tgl)} · ${h.judul}</h3><ul>${h.acara.map(a=>`<li>${a}</li>`).join('')}</ul></div></article>`).join('');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
  document.querySelectorAll('.day').forEach(d=>io.observe(d));
  const d=Math.ceil((new Date(Y,11,18)-now)/864e5);
  $('#count').textContent=d>0?`⏳ ${d} hari lagi menuju 18 Desember`:'🎄 Hari-H sudah tiba!';
}
if(page==='kejutan'){
  const box=$('#cards'),total=CONFIG.hari.length;let opened=0;
  box.innerHTML=CONFIG.hari.map(h=>`<button class="fc" aria-label="Buka kejutan ${h.tgl} Desember"><div><span class="f"><span class="em">🎁</span><b>${h.tgl} Des</b><small>${dn(h.tgl)} · ketuk buat buka</small></span><span class="b"><h3>${h.judul}</h3>${h.kejutan}</span></div></button>`).join('');
  const sum=()=>{$('#sum').textContent=opened===0?'':opened<total?`${opened} dari ${total} kejutan terbuka 💗`:'Sisanya rahasia sampai harinya 🤫'};
  box.onclick=e=>{const b=e.target.closest('.fc');if(!b||b.classList.contains('open'))return;
    b.classList.add('open');opened++;sum();const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,22,300)};
}
if(page==='jawab'){
  const yes=$('#yes'),no=$('#no'),T=['Nggak','Yakin?','Coba pikir lagi 🥺','Beneran nih?','Jangan gitu dong…','Kasih kesempatan ya 💗','Klik yang sebelah aja 😳'];
  let n=0;
  const run=e=>{e.preventDefault();n++;no.textContent=T[Math.min(n,T.length-1)];no.style.position='fixed';
    const y=yes.getBoundingClientRect(),w=no.offsetWidth,h=no.offsetHeight,gap=140;let x,t,ok=false;
    for(let k=0;k<40&&!ok;k++){x=R(10,Math.max(20,W-w-10));t=R(90,Math.max(120,H-h-90));
      const cx=Math.max(y.left-x-w,x-y.right,0),cy=Math.max(y.top-t-h,t-y.bottom,0);ok=Math.hypot(cx,cy)>gap}
    no.style.left=x+'px';no.style.top=t+'px'};
  // kabur hanya saat ditekan/diklik (bukan saat di-hover)
  let t0=0;
  no.addEventListener('pointerdown',e=>{t0=Date.now();run(e)});
  no.addEventListener('click',e=>{if(Date.now()-t0>400)run(e);else e.preventDefault()});
  yes.onclick=()=>{
    store.set('naca_jawab','mau');$('#ask').classList.add('hide');no.style.display='none';
    $('#done').classList.remove('hide');
    $('#final').textContent=`Sampai ketemu tanggal 18–20 Desember, ${CONFIG.nama}! Tiga hari penuh buat kita 🎄`;
    const msg=`Hai ${CONFIG.pengirim}, aku mau banget jalan! Tiga hari penuh, 18–20 Desember 💗`;
    $('#wa').href=`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(msg)}`;
    for(let i=0;i<14;i++)setTimeout(()=>burst(R(40,W-40),R(80,H*.6),34,380),i*300);
  };
}
})();