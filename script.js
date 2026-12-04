const PAGES = [
  {cover:true},
  {img:'school.jpg', title:'Little Minna', text:'Long before I knew you only your Height is still same as before, the world already had this smile in it. I am so glad it found its way to me.', q:'Can I say this smile was meant for me?'},
  {img:'henna.jpg', title:'Shy cheeks, henna hands', text:'Meri Jaan, you hide your face and I fall again. Every single time.', q:'Tumko pata hai kya sunder dikhti hai tum itni mst?'},
  {img:'celebration.jpg', title:'My colourful girl', text:'Pink, yellow, and you lost in the music. The whole room was blurry except you.', q:'Be honest: am I your favourite person in the whole world?', tricky:true},
  {video:'clip1.mp4', poster:'clip1.jpg', title:'A moving memory', text:'Some moments are too sweet for a still photo, Kuchu Kuchu. So I kept this one alive.', q:'Will you watch this again and smile?'},
  {img:'mirror.jpg', title:'Us, Dekh kya lagte hai humlog meri jaan', text:'Me standing close, you hiding behind the phone itni choti see hai ki chup jati  hai tum. This is my favourite place to be.', q:'Can I stand this close to you forever?'},
  {img:'night.jpg', title:'Night light, Minna', text:'Even in the dark you glow. I never need a lamp when you are around.', q:'Do you know you are my light?'},
  {video:'clip2.mp4', poster:'clip2.jpg', title:'Little bit of us', text:'A few seconds, but my heart replays them all day, Sunululu.', q:'Promise you will keep annoying me for the next 50 years?', tricky:true},
  {img:'dinner.jpg', title:'Dinner, you and me', text:'Good food is nice. Your head on my shoulder is better.', q:'Another dinner date soon?'},
  {img:'pinkoutfit.jpg', title:'Pretty in pink', text:'Red lips, a side glance, and I forget what I was saying. Again.', q:'Will you always look at me like this?'},
  {video:'clip3.mp4', poster:'clip3.jpg', title:'Just us being us', text:'No filters needed. This is the Minna I love most.', q:'Are we the cutest couple ever?'},
  {img:'boat.jpg', title:'Wind in your hair', text:'Water, sky, a red rose, and you. I would sail anywhere with you, Meri Jaan.', q:'Do you admit I am right about almost everything?', tricky:true},
  {img:'pearls.jpg', title:'My forever Minna', text:'Pearls in your ears, love in your eyes. Since 2018 you have been my favourite person, and nothing has changed.', q:'Will you stay mine, always?'},
  {game:true},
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
const songEmbed=document.getElementById('song-embed');
let songController=null;
let spotifyFallbackUsed=false;
const SONG_URI='spotify:track:6ccO3AdRs3A47ICAivRxnA';
const SONG_MIDPOINT_SECONDS=145;
function showSpotifyFallback(){
  if(songController||songEmbed.querySelector('iframe')) return;
  spotifyFallbackUsed=true;
  songEmbed.innerHTML='<iframe title="Tera Mera Hai Pyar Amar audio player" src="https://open.spotify.com/embed/track/6ccO3AdRs3A47ICAivRxnA?theme=0&amp;t=145" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';
}
window.onSpotifyIframeApiReady=IFrameAPI=>{
  if(spotifyFallbackUsed) return;
  IFrameAPI.createController(songEmbed,{width:'100%',height:80,uri:SONG_URI},controller=>{
    songController=controller;
    controller.loadEntity(SONG_URI,false,SONG_MIDPOINT_SECONDS);
    let replayPending=false;
    let restartingSong=false;
    controller.addListener('playback_update',event=>{
      const {playingURI,position,duration,isPaused,isBuffering}=event.data;
      if(playingURI!==SONG_URI||!duration) return;
      if(position>=duration-1500) replayPending=true;
      if(replayPending&&isPaused&&!isBuffering&&!restartingSong){
        replayPending=false;
        restartingSong=true;
        controller.loadEntity(SONG_URI,false,SONG_MIDPOINT_SECONDS);
        controller.play();
        setTimeout(()=>{restartingSong=false;},3000);
      }
    });
  });
};
const spotifyApi=document.createElement('script');
spotifyApi.src='https://open.spotify.com/embed/iframe-api/v1';
spotifyApi.async=true;
document.body.appendChild(spotifyApi);
setTimeout(showSpotifyFallback,8000);
env.addEventListener('click',()=>{
  if(songController) songController.play();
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
      <p class="sub">Every year with you is my favourite one, Minna, Meri Jaan, Kuchu Puchu, Sunululu. Whatever name I call you, it always means the same: my whole heart.</p>
      <div class="btns"><button class="yes">Yes, forever</button><button class="no">No</button></div><div class="toast"></div></div>`;
  } else if(p.game){
    inner=`<div class="card game-card">
      <div class="title">One last little challenge</div>
      <p class="text game-intro">A heartfelt message is waiting at the end. Clear the parking lane and guide the red bus to the exit to unlock it.</p>
      <div class="parking-heading"><span>Parking puzzle</span><span class="move-count">Moves: <b>0</b></span></div>
      <div class="parking-grid" role="group" aria-label="Bus parking puzzle"></div>
      <p class="game-status" role="status">Tap a bus to select it, then use the arrows to move it along its lane. Clear the red bus's path to the exit.</p>
      <div class="parking-controls" aria-label="Move selected bus">
        <button type="button" data-direction="up" aria-label="Move up">↑</button>
        <button type="button" data-direction="left" aria-label="Move left">←</button>
        <button type="button" data-direction="down" aria-label="Move down">↓</button>
        <button type="button" data-direction="right" aria-label="Move right">→</button>
      </div>
      <button type="button" class="read-message" hidden>Open the final message</button>
    </div>`;
  } else {
    inner=`<div class="card"><div class="frame">${mediaHTML(p)}</div>
      <div class="title">${p.title}</div><p class="text">${p.text}</p>
      <div class="question">${p.q}</div>
      <div class="btns"><button class="yes">Yes</button><button class="no">No</button></div><div class="toast"></div></div>`;
  }
  stage.innerHTML=`<section class="page">${inner}</section>`;
  window.scrollTo({top:0});
  const yes=stage.querySelector('.yes'), no=stage.querySelector('.no'), toast=stage.querySelector('.toast');
  if(p.game){setupParkingPuzzle(i);return;}
  yes.addEventListener('click',()=>{
    if(p.finale){celebrate();stage.querySelector('.card').innerHTML=`<div class="big">Happy Anniversary,<br>my Minna</div><p class="sub final-letter">Minna, you are the calm in my chaos, the laugh I look for in every room, and the home my heart keeps choosing.<br><br>Since 2018, every ordinary day beside you has become a memory I treasure. If life gave me a thousand beginnings, I would still find you and choose you in every one.<br><br>Thank you for being my favourite part of this life. I love you today, tomorrow, and in every tomorrow after that.<br><br>Forever yours,<br><b>Saif</b></p>`;bar.style.width='100%';}
    else render(i+1);
  });
  if(p.tricky) makeRunner(no,yes,toast); else
    no.addEventListener('click',()=>{toast.textContent=NO_MSGS[Math.random()*NO_MSGS.length|0];no.classList.remove('shake');void no.offsetWidth;no.classList.add('shake');});
}

function setupParkingPuzzle(pageIndex){
  const board=stage.querySelector('.parking-grid');
  const status=stage.querySelector('.game-status');
  const moveCount=stage.querySelector('.move-count b');
  const readMessage=stage.querySelector('.read-message');
  const cars=[
    {id:'love-bus',label:'LOVE',axis:'h',row:2,col:0,len:2,color:'love-bus'},
    {id:'blue-bus',label:'BUS',axis:'v',row:1,col:2,len:2,color:'blue-bus'},
    {id:'pink-bus',label:'BUS',axis:'h',row:0,col:1,len:2,color:'pink-bus'},
    {id:'green-bus',label:'BUS',axis:'v',row:0,col:4,len:2,color:'green-bus'},
    {id:'yellow-bus',label:'BUS',axis:'h',row:4,col:3,len:2,color:'yellow-bus'},
    {id:'purple-bus',label:'BUS',axis:'v',row:2,col:5,len:2,color:'purple-bus'},
    {id:'orange-bus',label:'BUS',axis:'v',row:2,col:3,len:2,color:'orange-bus'}
  ];
  let selectedId=null, moves=0, complete=false;

  function drawBoard(){
    board.replaceChildren();
    for(let row=0;row<6;row++) for(let col=0;col<6;col++){
      const cell=document.createElement('span');
      cell.className='parking-cell';
      cell.style.gridRow=String(row+1);
      cell.style.gridColumn=String(col+1);
      board.appendChild(cell);
    }
    cars.filter(car=>!car.exited).forEach(car=>{
      const bus=document.createElement('button');
      bus.type='button';
      bus.className=`parking-bus ${car.color}${car.id===selectedId?' selected':''}`;
      bus.textContent=car.label;
      bus.setAttribute('aria-label',`${car.id==='love-bus'?'Red love bus':car.label.toLowerCase()}, ${car.axis==='h'?'horizontal':'vertical'}`);
      bus.setAttribute('aria-pressed',String(car.id===selectedId));
      bus.style.gridRow=car.axis==='h'?`${car.row+1} / span 1`:`${car.row+1} / span ${car.len}`;
      bus.style.gridColumn=car.axis==='h'?`${car.col+1} / span ${car.len}`:`${car.col+1} / span 1`;
      bus.addEventListener('click',()=>{
        selectedId=car.id;
        status.textContent=car.id==='love-bus'?'This is your bus. Clear the lane, then drive it to the exit.':'Selected. Move this bus along its lane to clear the red bus’s path.';
        drawBoard();
      });
      board.appendChild(bus);
    });
  }

  function moveSelected(direction){
    if(complete) return;
    const car=cars.find(item=>item.id===selectedId);
    if(!car){status.textContent='Tap a bus first, then choose an arrow.';return;}
    const horizontal=direction==='left'||direction==='right';
    if((car.axis==='h')!==horizontal){status.textContent='This bus can only move along its lane.';return;}
    const delta=direction==='left'?-1:direction==='right'?1:direction==='up'?-1:1;
    const nextRow=car.row+(car.axis==='v'?delta:0);
    const nextCol=car.col+(car.axis==='h'?delta:0);
    for(let offset=0;offset<car.len;offset++){
      const row=car.axis==='h'?nextRow:nextRow+offset;
      const col=car.axis==='h'?nextCol+offset:nextCol;
      if(row<0||row>=6||col<0||col>=6){
        if(car.id==='love-bus'&&direction==='right'&&col>=6){
          car.exited=true;
          complete=true;
          moves++;
          moveCount.textContent=String(moves);
          status.textContent='You did it! The path is clear. The final message is ready. 💗';
          readMessage.hidden=false;
          drawBoard();
          return;
        }
        status.textContent='That bus cannot leave the parking area.';
        return;
      }
      const blocker=cars.find(other=>other.id!==car.id&&!other.exited&&Array.from({length:other.len},(_,n)=>({
        row:other.axis==='h'?other.row:other.row+n,
        col:other.axis==='h'?other.col+n:other.col
      })).some(cell=>cell.row===row&&cell.col===col));
      if(blocker){status.textContent='Another bus is in the way. Move it first.';return;}
    }
    car.row=nextRow;car.col=nextCol;moves++;
    moveCount.textContent=String(moves);
    status.textContent=car.id==='love-bus'?'Keep going, the exit is just ahead!':'Nice move. Keep clearing the red bus’s lane.';
    drawBoard();
  }

  drawBoard();
  stage.querySelectorAll('.parking-controls button').forEach(button=>button.addEventListener('click',()=>moveSelected(button.dataset.direction)));
  readMessage.addEventListener('click',()=>render(pageIndex+1));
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
