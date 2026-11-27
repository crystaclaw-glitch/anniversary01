// ✏️ EDIT DI SINI: nama, tanggal, angka, foto, dan semua isi pesan
const ANNIVERSARY_CONFIG={
 partnerName:"Solasta", fullName:"La Solasta", myName:"Aku",
 anniversaryNumber:1, anniversaryDate:"22 September 2026", theme:"cream-burgundy-blue",
 photos:{cover:"images/photo-1.png",framed:"images/photo-2.jpg",halfBody:"images/photo-3.jpg"},
 // {pn}=nama pasangan, {my}=namamu, {n}=angka, {NW}=ONE/TWO, {id}=satu/dua, {ord}=pertama/kedua, {yr}=year(s)
 stats:[{n:"{nn}",l:"{YR} TOGETHER",m:"{days} hari sudah kita lewati bersama sejak {start}."},{n:"∞",l:"COUNTLESS MEMORIES",m:"Terlalu banyak untuk dihitung, terlalu berharga untuk dilupakan."},{n:"24/7",l:"STILL CHOOSING EACH OTHER",m:"Setiap hari, termasuk hari ini."},{n:"+1",l:"MORE CHAPTERS AHEAD",m:"Bab berikutnya sudah menunggu kita."}],
 aboutLong:["Dua orang dengan kebiasaan dan cara berpikir yang berbeda ternyata bisa saling belajar. Ada hari-hari ketika kita sepakat tanpa banyak bicara, ada juga hari-hari ketika kita harus berhenti sebentar dan mencoba mengerti dari sudut yang lain.","Hubungan ini bukan tentang selalu sepakat, melainkan tentang tetap mau mendengarkan, belajar, dan memilih untuk berjalan bersama. Dan sampai hari ini, aku masih memilih itu, {pn}."],
 loves:[
  ["The way you care.","Caramu peduli tidak selalu berisik. Kadang hanya lewat pertanyaan kecil seperti \"udah makan?\", atau ingatanmu tentang hal-hal yang kuceritakan sepintas. Justru itu yang membuatku merasa diperhatikan."],
  ["Your little habits.","Kebiasaan-kebiasaan kecilmu, yang mungkin menurutmu biasa saja, diam-diam jadi hal yang paling kuhafal dan paling kusukai."],
  ["Your sense of humor.","Caramu membuat hal sepele jadi lucu, dan caramu tertawa sampai aku ikut tertawa tanpa tahu persis kenapa."],
  ["Your patience.","Terima kasih sudah sabar menghadapiku di hari-hari ketika aku tidak mudah dihadapi."],
  ["The way you make me feel safe.","Di dekatmu, aku tidak perlu berpura-pura. Rasanya seperti pulang ke tempat yang sudah lama kukenal."],
  ["Your affection.","Cara sayangmu hangat dan jujur, dan setiap kali muncul, ia selalu terasa seperti hadiah kecil."],
  ["Your presence.","Kamu tidak harus melakukan apa-apa. Cukup ada, dan hariku terasa lebih ringan."],
  ["The little things you do without realizing it.","Hal-hal kecil yang kamu lakukan tanpa sadar, dan tak pernah kamu anggap penting, justru yang paling sering membuatku jatuh sayang lagi."]],
 reasons:[
  ["Because We Keep Trying","Karena kita tidak selalu punya cara yang sama dalam menghadapi sesuatu, tetapi masih mau mencoba memahami satu sama lain.","Ada hari ketika caraku dan caramu berbenturan. Tapi kita tidak berhenti di situ. Kita duduk, bicara, mencoba lagi, dan itu yang membuatku bangga pada kita."],
  ["Because We Make Room for Each Other","Karena kita belajar memberi ruang, bukan hanya untuk kebahagiaan, tetapi juga untuk perbedaan dan kekurangan masing-masing.","Memberi ruang bukan berarti menjauh. Itu cara kita menghargai bahwa masing-masing punya dunia sendiri, lalu tetap memilih pulang ke dunia yang kita bangun berdua."],
  ["Because Little Things Matter","Karena perhatian kecil, percakapan sederhana, dan kebiasaan sehari-hari ternyata punya arti yang besar.","Pesan singkat, tawaran minum, cerita receh di sela hari. Hal-hal kecil itulah yang selama ini diam-diam menjaga kita."],
  ["Because We Choose to Grow","Karena kita tidak hanya ingin mempertahankan hubungan, tetapi juga ingin menjadi dua orang yang lebih baik di dalamnya.","Aku ingin jadi versi diriku yang lebih baik, bukan untuk dipamerkan, tapi supaya hubungan ini punya tempat yang lebih nyaman untuk kita berdua."],
  ["Because I Still Want You Here","Karena setelah {id} tahun, aku masih ingin menemukanmu dalam cerita-cerita berikutnya.","Jawabanku masih sama seperti hari pertama. Ceritakan lagi harimu, dan biarkan aku jadi bagian dari bab berikutnya."]],
 requests:[
  ["Don't Save All Your Cuddles for Midnight.","Manja boleh, asal tidak hanya malam.","Aku suka sekali saat kamu manja, mencari perhatian, dan tiba-tiba ingin dekat denganku setiap malam. Tapi, boleh nggak kalau versi manis kamu itu nggak cuma muncul menjelang tidur? Aku juga mau dapat jatah manja di siang hari, sore hari, bahkan di waktu-waktu random. Pokoknya, jangan batasi sayangnya cuma pada jam malam, ya?"],
  ["More Random Affection.","Perhatian spontan, bukan hanya saat kangen.","Pelukan tiba-tiba, pesan \"lagi mikirin kamu\", atau sekadar tangan yang digenggam tanpa alasan. Kejutan kecil seperti itu selalu membuat hariku lebih lembut. Lebih banyak lagi, ya?"],
  ["Tell Me More About Your Day.","Aku mau jadi tempat kamu bercerita.","Aku ingin tetap menjadi tempat kamu bercerita, bahkan tentang hal-hal yang menurutmu sepele. Siapa tahu, justru dari cerita kecil itu aku makin mengenalmu."],
  ["More Little Dates.","Sederhana pun sudah menyenangkan.","Tidak harus selalu pergi jauh atau mengeluarkan banyak uang. Jajan di pinggir jalan, jalan sore tanpa tujuan, atau nonton bareng di rumah, semuanya sudah jadi kencan terbaik asal bersamamu."],
  ["Keep Being Sweet, Even on Ordinary Days.","Jangan romantis hanya saat spesial.","Jangan hanya romantis ketika ada momen spesial. Aku ingin kita tetap saling menyayangi di hari Selasa yang biasa-biasa saja."]],
 wishes:[["More laughter.","Semoga tawa kita tidak pernah kehabisan alasan."],["More adventures.","Semoga ada banyak tempat baru yang kita datangi berdua."],["More patience.","Semoga kita selalu sabar satu sama lain, terutama saat lelah."],["More understanding.","Semoga kita makin pandai mengerti tanpa harus menjelaskan panjang."],["More affection.","Semoga sayang kita tidak pernah dihemat."],["More memories.","Semoga galeri kenangan kita makin penuh."],["More years together.","Semoga {pn} dan aku punya banyak tahun lagi. Banyak sekali."]],
 finalNote:"{pn}, kalau kamu membaca ini, berarti kamu sudah menjelajahi cerita kecil yang kubuat untukmu. Terima kasih untuk {id} tahun ini: untuk tawa, kesabaran, dan setiap hal kecil yang mungkin tak kamu sadari berarti begitu banyak.\n\nAku tidak berjanji hubungan ini akan selalu mudah. Tapi aku berjanji akan terus mencoba, terus mendengarkan, dan terus memilihmu.\n\nSelamat hari jadi {ord}, kesayanganku. Aku masih sangat bersemangat untuk tahun-tahun berikutnya.\n\n— {my}"
};
// ===== helpers =====
const C=ANNIVERSARY_CONFIG,N=C.anniversaryNumber,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=a=>a[Math.random()*a.length|0],vib=n=>navigator.vibrate&&navigator.vibrate(n);
const NW=['ZERO','ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN'][N]||N,ID=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh'][N]||N,ORD=['','pertama','kedua','ketiga','keempat','kelima','keenam','ketujuh','kedelapan','kesembilan','kesepuluh'][N]||('ke-'+N),EN=['','First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth'][N]||N+'th';
const MO=['january','february','march','april','may','june','july','august','september','october','november','december','januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
const pd=s=>{const p=s.split(' ');return new Date(+p[2],MO.indexOf(p[1].toLowerCase())%12,+p[0])};
const end=pd(C.anniversaryDate),st=new Date(end);st.setFullYear(end.getFullYear()-N);
const days=Math.max(0,Math.floor((Date.now()-st)/864e5)),fmt=d=>d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const T=s=>s.replace(/{(\w+)}/g,(m,k)=>({pn:C.partnerName,my:C.myName,n:N,nn:String(N).padStart(2,'0'),NW,id:ID,ord:ORD,yr:N>1?'years':'year',YR:N>1?'YEARS':'YEAR',days:days.toLocaleString('id-ID'),start:fmt(st)})[k]??m);
const toast=m=>{const t=$('#toast');t.textContent=T(m);t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),3200)};
// ===== confetti =====
const cv=$('#cf'),x=cv.getContext('2d');let Q=[],run=0;const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(px,py,n=80){const cols=['#6a1a22','#b8d3ee','#fbf3dc','#c9892b','#8aa9c9'];for(let i=0;i<n;i++)Q.push({x:px,y:py,vx:(Math.random()-.5)*14,vy:-Math.random()*12-3,r:Math.random()*7+4,c:cols[i%5],a:1,t:Math.random()*6,vt:(Math.random()-.5)*.3,k:i%3});if(!run){run=1;loop()}}
function loop(){x.clearRect(0,0,cv.width,cv.height);Q=Q.filter(p=>p.a>.02);Q.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.t+=p.vt;p.a-=.007;x.save();x.globalAlpha=Math.max(p.a,0);x.translate(p.x,p.y);x.rotate(p.t);x.fillStyle=p.c;if(p.k)x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);else{x.beginPath();x.arc(0,0,p.r/2.5,0,7);x.fill()}x.restore()});Q.length?requestAnimationFrame(loop):run=0}
const mid=()=>burst(innerWidth/2,innerHeight/2,130);
// ===== build sections =====
const L=a=>a.map(T);
const SL=[
`<div class="stp"></div>`,
];
const H=[];
H.push(`<span class="chip r" style="--i:0">${N*365} DAYS OF US</span>
<div class="hr r" style="--i:1"><div class="stp"></div><h1>${NW}<br>${N>1?'YEARS.':'YEAR.'}<br>STILL YOU.</h1><img class="cut" id="cut" src="${C.photos.cover}" alt=""></div>
<p class="hi r" style="--i:2">Hi, my favorite person.</p>
<p class="lead r" style="--i:3">Satu tahun mungkin terdengar seperti waktu yang sederhana bagi sebagian orang. Namun, bagiku, ada begitu banyak cerita yang berhasil kita kumpulkan di dalamnya. Ada tawa, percakapan panjang, hal-hal kecil, dan berbagai momen yang membuatku semakin mengenalmu. Dan setelah semua itu, aku masih ingin memilih orang yang sama: kamu.</p>
<button class="btn r" id="go" style="--i:4">EXPLORE OUR STORY ♡</button>`.replace('Satu tahun mungkin','Satu tahun mungkin'));
H.push(`<span class="kk r" style="--i:0">A LITTLE ABOUT US</span><h2 class="r" style="--i:1">${NW} ${N>1?'YEARS':'YEAR'}, COUNTLESS LITTLE MOMENTS.</h2>
<div class="row r" style="--i:2"><div class="fr" id="fr"><img src="${C.photos.framed}" alt=""></div><div class="sts" id="sts"></div></div>
<p class="sub r" style="--i:3">${T(C.aboutLong[0])}</p><button class="btn r" id="ab" style="--i:4">BACA CERITANYA +</button>`);
H.push(`<span class="kk r" style="--i:0">WHAT I LIKE ABOUT YOU</span><h2 class="r" style="--i:1">THINGS I FIND LOVELY ABOUT YOU.</h2>
<div class="bento r" style="--i:2" id="bn">${C.loves.map((l,i)=>`<button class="bc c${i%3}" data-i="${i}"><small>0${i+1}</small><b>${l[0]}</b></button>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">WHY WE'RE STILL HERE</span><h2 class="r" style="--i:1">WHY I STILL CHOOSE US.</h2>
<div class="rvs r" style="--i:2" id="rvs">${C.reasons.map((v,i)=>`<div class="rv" data-i="${i}"><div class="s">★★★★★</div><h4>0${i+1} — ${v[0]}</h4><p>${T(v[1])}</p><p class="lg">${T(v[2])}</p></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">A LITTLE THING I WANT MORE OF</span><h2 class="r" style="--i:1">ONE LITTLE REQUEST...</h2><p class="sub r" style="--i:2"><i>Not a complaint, just a little wish from someone who loves you.</i> <b id="rc">0/${C.requests.length}</b></p>
<div class="rvs r" style="--i:3" id="rqs">${C.requests.map((v,i)=>`<div class="rq" data-i="${i}"><b>0${i+1}</b><div>${v[0]}<small>${v[1]}</small></div></div>`).join('')}</div>`);
H.push(`<span class="kk r" style="--i:0">MY FAVORITE PART IS STILL YOU</span><h2 class="r" style="--i:1">AFTER ALL THIS TIME, IT'S STILL YOU.</h2>
<div class="fav r" style="--i:2"><div class="ph3" id="ph3"><img src="${C.photos.halfBody}" alt=""></div><p class="sub" style="font-size:12.5px;line-height:1.55">Terima kasih sudah menjadi bagian dari satu tahun yang begitu berarti ini. Terima kasih karena sudah bertahan, sudah berusaha, sudah memberikan waktumu, dan sudah menjadi dirimu sendiri di dalam hubungan ini. Aku tahu kita masih punya banyak hal untuk dipelajari, tetapi aku tidak ingin berhenti belajar bersamamu.</p></div>
<div class="qt r" id="qt" style="--i:3">I don't just want another year with you. I want all the ordinary days in between, too.</div>`);
H.push(`<span class="kk r" style="--i:0">OUR NEXT CHAPTER</span><h2 class="r" style="--i:1">LET'S MAKE MORE YEARS FEEL LIKE HOME.</h2>
<p class="sub r" style="--i:2;font-size:12.5px">Aku tidak tahu persis seperti apa tahun-tahun yang akan datang. Mungkin akan ada banyak hal baru, perubahan, tantangan, dan cerita yang belum pernah kita bayangkan. Tapi, kalau boleh meminta satu hal, aku ingin kita tetap menjadi dua orang yang saling menemukan jalan pulang. Tetap memilih satu sama lain, bahkan ketika hari tidak selalu mudah.</p>
<div class="chs r" style="--i:3" id="chs">${C.wishes.map((w,i)=>`<button class="ch" data-i="${i}">${w[0]}</button>`).join('')}</div>
<p class="fin r" style="--i:4">Happy ${EN} Anniversary, My Love.<i>${NW[0]+NW.slice(1).toLowerCase()} ${N>1?'years':'year'} down, forever to go. ♡</i></p>
<button class="btn r" id="lm" style="--i:5">READ MY LAST MESSAGE</button>`);
const NAV=[['Cover','HOME'],['Our Story','01'],['What I Love','02'],['Our Reasons','03'],['Little Changes','04'],['My Favorite','05'],['Future Plans','06']];
$('#deck').innerHTML=H.map((h,i)=>`<section class="slide${i==3?' blue':''}" data-i="${i}">${h}${i==0?'<b class="fl2" style="left:8%;bottom:30%">✦</b>':''}</section>`).join('');
const S=$$('.slide');
// ===== modal =====
let onClose=null;
function md(k,t,b,ac,fn){$('#kk').textContent=T(k);$('#tt').textContent=T(t);$('#bd').innerHTML=b.map(p=>`<p>${T(p)}</p>`).join('');const a=$('#ac');a.style.display=ac?'':'none';a.textContent=ac||'';a.onclick=()=>{close();fn&&fn()};$('#md').classList.add('on');$('#sh').scrollTop=0;vib(15)}
function close(){$('#md').classList.remove('on')}$('#x').onclick=close;$('#md').onclick=e=>{if(e.target.id=='md')close()};
// ===== navigation =====
let c=0;const dots=$('#dots');S.forEach((_,i)=>{const b=document.createElement('b');b.onclick=()=>go(i);dots.appendChild(b)});
$('#ml').innerHTML=NAV.map((n,i)=>`<li data-i="${i}">${n[0]}<small>${n[1]}</small></li>`).join('');
const wp=$('#wipe');wp.innerHTML=Array.from({length:8},(_,i)=>`<i style="--k:${i}"></i>`).join('');
function show(n){c=n;S.forEach((s,i)=>s.classList.toggle('active',i==n));[...dots.children].forEach((b,i)=>b.classList.toggle('on',i==n));$('#prev').disabled=n==0;$('#next').disabled=n==S.length-1;$('#prog i').style.width=((n+1)/S.length*100)+'%'}
function go(n){if(n<0||n>=S.length||n==c)return;$('#menu').classList.remove('on');wp.classList.remove('go');void wp.offsetWidth;wp.classList.add('go');vib(10);setTimeout(()=>show(n),480)}
$('#prev').onclick=()=>go(c-1);$('#next').onclick=()=>go(c+1);$('#go').onclick=e=>{burst(e.clientX,e.clientY,50);go(1)};
$('#mb').onclick=()=>$('#menu').classList.add('on');$('#mx').onclick=()=>$('#menu').classList.remove('on');$$('#ml li').forEach(l=>l.onclick=()=>go(+l.dataset.i));
addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(c+1);if(e.key=='ArrowLeft')go(c-1)});
let tx=0;addEventListener('touchstart',e=>tx=e.target.closest('#md,#menu')?null:e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)go(c+(d<0?1:-1))});
show(0);
// ===== slide 1: easter eggs =====
let lg=0;$('#logo').onclick=()=>{lg++;toast(lg<5?'Tinggal '+(5-lg)+' ketukan lagi...':'');if(lg==5){lg=0;mid();md('EASTER EGG #1','Kamu menemukan catatan rahasia!',['Hai {pn}. Kalau kamu mengetuk logo ini lima kali, berarti kamu memang suka menjelajah. Itu salah satu hal yang kusuka darimu.','Pssst: aku sayang kamu, hari ini dan besok.'])}};
let cb=0;$('#cut').onclick=e=>{const el=$('#cut');el.classList.remove('bn');void el.offsetWidth;el.classList.add('bn');setTimeout(()=>el.classList.remove('bn'),650);cb++;burst(e.clientX,e.clientY,40);toast(['Kedip kedip 😉','Gemas sekali, ya.','Stroberi paling manis versi {pn}.'][cb%3])};
// ===== slide 2 =====
$('#sts').innerHTML=C.stats.map((s,i)=>`<div class="st" data-i="${i}"><b>${T(s.n)}</b><small>${T(s.l)}</small></div>`).join('');
$$('.st').forEach(s=>s.onclick=e=>{toast(C.stats[s.dataset.i].m);burst(e.clientX,e.clientY,20)});
$('#fr').onclick=e=>{burst(e.clientX,e.clientY,30);toast('Satu foto, satu bingkai, satu orang yang paling kusayang.')};
$('#ab').onclick=()=>md('A LITTLE ABOUT US','{NW} {YR}, countless little moments.',C.aboutLong,'TUTUP');
// ===== slide 3 =====
$$('.bc').forEach(b=>b.onclick=()=>{const l=C.loves[b.dataset.i];md('THINGS I FIND LOVELY','0'+(+b.dataset.i+1)+'. '+l[0],[l[1]],'AKU SETUJU ✓')});
// ===== slide 4 =====
$$('.rv').forEach(r=>r.onclick=e=>{const o=r.classList.contains('on');$$('.rv').forEach(v=>v.classList.remove('on'));if(!o){r.classList.add('on');burst(e.clientX,e.clientY,20)}vib(10)});
// ===== slide 5 =====
let nt=0;$$('.rq').forEach(r=>r.onclick=()=>{const q=C.requests[r.dataset.i];md('ONE LITTLE REQUEST','0'+(+r.dataset.i+1)+'. '+q[0],[q[2]],r.classList.contains('ok')?'OKE LAGI':'NOTED, SAYANG ✓',()=>{if(!r.classList.contains('ok')){r.classList.add('ok');nt++;$('#rc').textContent=nt+'/'+C.requests.length;burst(innerWidth/2,innerHeight/2,60);if(nt==C.requests.length){setTimeout(mid,300);toast('Semua permintaan sudah dicatat. Terima kasih, sayang 🙈')}}})});
// ===== slide 6 =====
$('#ph3').onclick=e=>{burst(e.clientX,e.clientY,50);toast('Dari semua foto, ini yang paling sering kupandangi.')};
let qc=0;$('#qt').onclick=e=>{qc++;burst(e.clientX,e.clientY,30);if(qc==3){qc=0;mid();md('EASTER EGG #2','Catatan tersembunyi',['Ketukan ketiga. Sekarang aku tahu kamu pembaca yang teliti.','Jangan lupa: hari-hari biasa bersamamu adalah hari-hari terbaikku.'])}else toast('Ketuk dua kali lagi, ada yang tersembunyi.')};
// ===== slide 7 =====
let wc=0;$$('.ch').forEach(h=>h.onclick=e=>{const w=C.wishes[h.dataset.i];if(!h.classList.contains('on')){h.classList.add('on');wc++;if(wc==C.wishes.length){setTimeout(mid,300)}}toast(w[1]);burst(e.clientX,e.clientY,20)});
$('#lm').onclick=()=>{mid();md('THE LAST MESSAGE','Untuk kamu, {pn}',C.finalNote.split('\n\n'),'DITERIMA ♡',()=>burst(innerWidth/2,innerHeight/2,150))};
// ===== ambient + cursor + tap =====
setInterval(()=>{if(document.hidden)return;const h=document.createElement('span');h.className='fd';h.textContent=rnd(['✦','○','◇']);const d=8+Math.random()*6;h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*14}px;animation-duration:${d}s;--dx:${(Math.random()-.5)*100}px`;$('#fx').appendChild(h);setTimeout(()=>h.remove(),d*1000)},1000);
addEventListener('pointerdown',e=>{if(e.target.closest('#ui,#md'))return;const p=document.createElement('span');p.className='pp';p.textContent=rnd(['✦','+','○']);p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),900)});
const cur=$('#cur');addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.classList.toggle('h',!!e.target.closest('button,.st,.bc,.rv,.rq,.ch,.fr,.ph3,.qt,.cut'))}});
/* perbaikan: kartu alasan muat di HP & bisa di-scroll */
.slide{overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch}
.rvs{flex:1;min-height:0;overflow-y:auto;padding-bottom:8px;-webkit-overflow-scrolling:touch}
.rv{padding:8px 12px}
.rv .s{font-size:9px;line-height:1.1}
.rv h4{font-size:14px}
.rv p{font-size:12px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rv.on p{-webkit-line-clamp:unset;display:block}
.rv .lg{display:block;-webkit-line-clamp:unset}
.rv.on .lg{max-height:140px}
@media(max-height:720px){h2{font-size:clamp(22px,6.8vw,29px)}.slide{gap:6px}.ch{padding:6px 12px;min-height:34px}.fin{font-size:clamp(20px,6.4vw,26px)}.slide .sub{font-size:12px!important;line-height:1.45}.btn{min-height:44px;padding:11px 24px}}
