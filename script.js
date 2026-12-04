const PAGES = [
  {cover:true},
  {img:'school.jpg', title:'Little Minna', text:'Long before I knew you only your Height is still same as before, the world already had this smile in it. I am so glad it found its way to me.', q:'Can I say this smile was meant for me?'},
  {img:'henna.jpg', title:'Shy cheeks, henna hands', text:'Mari Jaan, you hide your face and I fall again. Every single time.', q:'Tumko pata hai kya sunder dikhti hai tum itni mst?'},
  {img:'celebration.jpg', title:'My colourful girl', text:'Pink, yellow, and you lost in the music. The whole room was blurry except you.', q:'Be honest: am I your favourite person in the whole world?', tricky:true},
  {video:'clip1.mp4', poster:'clip1.jpg', title:'A moving memory', text:'Some moments are too sweet for a still photo, Kuchu Kuchu. So I kept this one alive.', q:'Will you watch this again and smile?'},
  {img:'mirror.jpg', title:'Us, Dekh kya lagte hai humlog meri jaan', text:'Me standing close, you hiding behind the phone itni choti see hai ki chup jati  hai tum. This is my favourite place to be.', q:'Can I stand this close to you forever?'},
  {img:'night.jpg', title:'Night light, Minna', text:'Even in the dark you glow. I never need a lamp when you are around.', q:'Do you know you are my light?'},
  {video:'clip2.mp4', poster:'clip2.jpg', title:'Little bit of us', text:'A few seconds, but my heart replays them all day, Sunululu.', q:'Promise you will keep annoying me for the next 50 years?', tricky:true},
  {img:'dinner.jpg', title:'Dinner, you and me', text:'Good food is nice. Your head on my shoulder is better.', q:'Another dinner date soon?'},
  {img:'pinkoutfit.jpg', title:'Pretty in pink', text:'Red lips, a side glance, and I forget what I was saying. Again.', q:'Will you always look at me like this?'},
  {video:'clip3.mp4', poster:'clip3.jpg', title:'Just us being us', text:'No filters needed. This is the Minna I love most.', q:'Are we the cutest couple ever?'},
  {img:'boat.jpg', title:'Wind in your hair', text:'Water, sky, a red rose, and you. I would sail anywhere with you, Mari Jaan.', q:'Do you admit I am right about almost everything?', tricky:true},
  {img:'pearls.jpg', title:'My forever Minna', text:'Pearls in your ears, love in your eyes. Since 2018 you have been my favourite person, and nothing has changed.', q:'Will you stay mine, always?'},
  {finale:true}
];
const NO_MSGS = ['Meri jaan, dil toh Yes keh raha hai na? 💖','Bht acha try ki, meri jaan. Ab Yes dabao na!','Hehe, mera wala button try karo, meri jaan.','No aaj chhutti par hai. Pink wala button dabao!','Meri jaan, surprise ke liye Yes pe click karo.'];
const stage=document.getElementById('stage'), bar=document.getElementById('bar');
let cur=0;

/* petals */
const petalBox=document.getElementById('petals');
setInterval(()=>{const p=document.createElement('span');p.className='petal';p.textContent=['🌸','💗','🌷','💖'][Math.random()*4|0];
  p.style.left=Math.random()*100+'vw';p.style.fontSize=(14+Math.random()*16)+'px';p.style.animationDuration=(6+Math.random()*6)+'s';
  petalBox.appendChild(p);setTimeout(()=>p.remove(),12500);},700);

/* envelope */
const env=document.getElementById('envelope');
env.addEventListener('click',()=>{
  env.classList.add('open');
  setTimeout(()=>{document.getElementById('envelope-screen').classList.remove('active');
    document.getElementById('story').classList.remove('hidden');render(0);},1500);
});

function mediaHTML(p){
  if(p.video) return `<video src="${p.video}" poster="${p.poster}" muted loop playsinline autoplay></video>`;
  return `<img src="${p.img}" alt="">`;
}

function render(i){
  cur=i;
  const p=PAGES[i];
  bar.style.width=(i/(PAGES.length-1)*100)+'%';
  let inner='';
  if(p.cover){
    inner=`<div class="card"><div class="big">Happy Anniversary,<br>my Minna</div>
      <p class="sub">5th December<br>Together since 2018, and still falling for you.</p>
      <span class="years">Tap Yes to begin</span>
      <div class="question">Meri jaan, ek chhote se surprise ke liye ready?</div>
      <div class="btns"><button class="yes">Yes</button><button class="no">No</button></div><div class="toast"></div></div>`;
  } else if(p.finale){
    inner=`<div class="card"><div class="big">Will you keep choosing me, forever?</div>
      <p class="sub">Every year with you is my favourite one, Minna, Mari Jaan, Kuchu Puchu, Sunululu. Whatever name I call you, it always means the same: my whole heart.</p>
      <div class="btns"><button class="yes">Yes, forever</button><button class="no">No</button></div><div class="toast"></div></div>`;
  } else {
    inner=`<div class="card"><div class="frame">${mediaHTML(p)}</div>
      <div class="title">${p.title}</div><p class="text">${p.text}</p>
      <div class="question">${p.q}</div>
      <div class="btns"><button class="yes">Yes</button><button class="no">No</button></div><div class="toast"></div></div>`;
  }
  stage.innerHTML=`<section class="page">${inner}</section>`;
  window.scrollTo({top:0});
  const yes=stage.querySelector('.yes'), no=stage.querySelector('.no'), toast=stage.querySelector('.toast');
  yes.addEventListener('click',()=>{
    if(p.finale){celebrate();stage.querySelector('.card').innerHTML=`<div class="big">Happy Anniversary,<br>my Minna</div><p class="sub">I love you today, tomorrow and always.<br>Forever yours,<br><b>Saif</b></p>`;bar.style.width='100%';}
    else render(i+1);
  });
  if(p.tricky) makeRunner(no,yes,toast); else
    no.addEventListener('click',()=>{toast.textContent=NO_MSGS[Math.random()*NO_MSGS.length|0];no.classList.remove('shake');void no.offsetWidth;no.classList.add('shake');});
}

function makeRunner(no,yes,toast){
  let attempts=0;
  let lastAttemptAt=0;
  const run=e=>{
    e.preventDefault();
    const now=Date.now();
    if(e.type==='pointerdown' && now-lastAttemptAt>250){
      attempts++;
      lastAttemptAt=now;
      if(attempts>=4){
        toast.textContent='Bas ho gaya, meri jaan! Ab toh Yes pe click kar de, meri jaan. 💖';
        no.classList.remove('runner');
        no.style.left='';
        no.style.top='';
        no.style.width='';
        no.removeEventListener('pointerdown',run);
        no.removeEventListener('mouseenter',run);
        return;
      }
    }
    const r=no.getBoundingClientRect();
    no.style.width=r.width+'px';
    no.classList.add('runner');
    const yr=yes.getBoundingClientRect();
    let x,y,tries=0;
    do{ x=10+Math.random()*(innerWidth-r.width-20); y=10+Math.random()*(innerHeight-r.height-20); tries++; }
    while(tries<30 && x<yr.right+10 && x+r.width>yr.left-10 && y<yr.bottom+10 && y+r.height>yr.top-10);
    no.style.left=x+'px'; no.style.top=y+'px';
  };
  no.addEventListener('pointerdown',run);
  no.addEventListener('mouseenter',run);
  no.addEventListener('click',e=>e.preventDefault());
}

function celebrate(){
  const b=document.createElement('div');b.className='burst';
  for(let i=0;i<60;i++){const s=document.createElement('i');s.textContent=['🌸','💗','💖','🌷'][i%4];
    s.style.left='50%';s.style.top='55%';s.style.fontSize=(16+Math.random()*20)+'px';
    s.style.setProperty('--x',(Math.random()*160-80)+'vw');s.style.setProperty('--y',(Math.random()*-100-10)+'vh');
    b.appendChild(s);}
  document.body.appendChild(b);setTimeout(()=>b.remove(),3000);
}
