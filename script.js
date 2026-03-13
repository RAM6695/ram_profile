// CURSOR
const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function anim(){cur.style.left=mx+'px';cur.style.top=my+'px';rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(anim);})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.width='20px';cur.style.height='20px';cur.style.background='var(--accent2)';ring.style.width='52px';ring.style.height='52px';});
  el.addEventListener('mouseleave',()=>{cur.style.width='12px';cur.style.height='12px';cur.style.background='var(--accent)';ring.style.width='38px';ring.style.height='38px';});
});

// SCROLL PROGRESS
const sb=document.getElementById('scroll-bar');
window.addEventListener('scroll',()=>{sb.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';});

// PARTICLES
const cv=document.getElementById('particles'),ctx=cv.getContext('2d');
let W,H,dots=[];
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
resize();window.addEventListener('resize',resize);
for(let i=0;i<65;i++)dots.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.3,dx:(Math.random()-.5)*.28,dy:(Math.random()-.5)*.28,a:Math.random()*.8+.2});
(function draw(){
  ctx.clearRect(0,0,W,H);
  dots.forEach(d=>{
    ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(0,229,255,${d.a*.55})`;ctx.fill();
    d.x+=d.dx;d.y+=d.dy;
    if(d.x<0||d.x>W)d.dx*=-1;if(d.y<0||d.y>H)d.dy*=-1;
  });
  for(let i=0;i<dots.length;i++)for(let j=i+1;j<dots.length;j++){
    const dx=dots[i].x-dots[j].x,dy=dots[i].y-dots[j].y,dist=Math.sqrt(dx*dx+dy*dy);
    if(dist<120){ctx.beginPath();ctx.moveTo(dots[i].x,dots[i].y);ctx.lineTo(dots[j].x,dots[j].y);ctx.strokeStyle=`rgba(0,229,255,${(1-dist/120)*.07})`;ctx.lineWidth=.5;ctx.stroke();}
  }
  requestAnimationFrame(draw);
})();

// TYPING
const phrases=['MERN Stack Developer','Full Stack Engineer','PHP & MySQL Developer','React.js Learner','Problem Solver'];
let pi=0,ci=0,del=false;const typed=document.getElementById('typed');
(function type(){
  const ph=phrases[pi];
  if(!del){typed.textContent=ph.slice(0,++ci);if(ci===ph.length){del=true;setTimeout(type,1800);return;}}
  else{typed.textContent=ph.slice(0,--ci);if(ci===0){del=false;pi=(pi+1)%phrases.length;}}
  setTimeout(type,del?50:90);
})();

// REVEAL
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('on');}),{threshold:.12});
document.querySelectorAll('.rv,.rvl,.rvr').forEach(el=>io.observe(el));

// SKILL BARS
const bio=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.querySelectorAll('.sb-f').forEach(b=>b.style.width=b.dataset.w+'%');}),{threshold:.3});
document.querySelectorAll('.sg').forEach(el=>bio.observe(el));

// NAV ACTIVE
const secs=document.querySelectorAll('section[id]'),nas=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';secs.forEach(s=>{if(scrollY>=s.offsetTop-200)cur=s.id;});
  nas.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
});

// FORM
function send(){
  const n=document.getElementById('fn').value,e=document.getElementById('fe').value,s=document.getElementById('fs').value,m=document.getElementById('fm').value;
  if(!n||!e||!s||!m){alert('Please fill in all fields!');return;}
  const ok=document.getElementById('fsuccess');ok.style.display='block';
  ['fn','fe','fs','fm'].forEach(id=>document.getElementById(id).value='');
  setTimeout(()=>ok.style.display='none',5000);
}