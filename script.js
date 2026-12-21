document.documentElement.classList.add('js');
var els=document.querySelectorAll('section h2,.c,.tl');
els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=(i%4)*90+'ms'});
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){o.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
var R=['IT Systems & Network Technician (Bac+2)','Linux & Cloud Enthusiast','Virtualization Practitioner','Python Automation'],t=document.getElementById('ty'),ri=0,ci=R[0].length,del=false;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){(function tick(){var w=R[ri];ci+=del?-1:1;t.textContent=w.slice(0,ci);var d=del?35:70;if(!del&&ci===w.length){del=true;d=1600}else if(del&&ci===0){del=false;ri=(ri+1)%R.length;d=300}setTimeout(tick,d)})()}
(function(){var c=document.getElementById('net'),x=c.getContext('2d'),P=[],W,H,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rs(){var r=c.parentNode.getBoundingClientRect();W=c.width=r.width;H=c.height=r.height;var n=Math.min(60,Math.floor(W*H/14000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6})}
function dr(){var col=getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2563eb';x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=col;
for(var i=0;i<P.length;i++){var p=P[i];if(!rm){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,2,0,6.3);x.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.globalAlpha=(1-d/120)*.35;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}
if(!rm)requestAnimationFrame(dr)}
rs();dr();addEventListener('resize',function(){rs();if(rm)dr()})})();
var pg=document.getElementById('pg');addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.c').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');if(rm||c.classList.contains('term')||c.classList.contains('nt'))return;c.style.transitionDelay='0s';c.style.transition='transform .1s';c.style.transform='perspective(700px) rotateX('+((.5-py)*8)+'deg) rotateY('+((px-.5)*8)+'deg) translateY(-5px)'});c.addEventListener('mouseleave',function(){c.style.transform='';c.style.transition=''})});
var fb=document.querySelectorAll('.fl button'),pc=document.querySelectorAll('#projects .g .c');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f,k=0;pc.forEach(function(c){var s=f==='all'||c.dataset.cat===f;c.classList.toggle('hid',!s);if(s){c.classList.add('in');c.style.transitionDelay='0s';c.classList.remove('pop');void c.offsetWidth;c.style.animationDelay=(k++*60)+'ms';c.classList.add('pop')}})})});
var st=document.querySelectorAll('.stats b');st[0].dataset.n=pc.length;
st.forEach(function(e){var n=+e.dataset.n,s=null;if(rm){e.textContent=n;return}function f(t){if(!s)s=t;var p=Math.min((t-s)/1400,1);e.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)}setTimeout(function(){requestAnimationFrame(f)},700)})})();
document.getElementById('cvb').addEventListener('click',function(){var p=document.getElementById('cvp'),o=p.hidden;p.hidden=!o;this.textContent=o?'Hide CV':'View CV';this.setAttribute('aria-expanded',String(o));if(o)p.scrollIntoView({behavior:'smooth',block:'nearest'})});
document.getElementById('lb').addEventListener('click',function(){var p=document.getElementById('lp'),o=p.hidden,f=p.querySelector('iframe');if(o&&!f.getAttribute('src'))f.setAttribute('src','https://drive.google.com/file/d/1tQKwdTWk3wdnB74kR68rFlm59sQ_PnvI/preview');p.hidden=!o;this.textContent=o?'Hide cover letter':'View cover letter';this.setAttribute('aria-expanded',String(o));if(o)p.scrollIntoView({behavior:'smooth',block:'nearest'})});
document.getElementById('cvb').addEventListener('click',function(){var f=document.querySelector('#cvp iframe');if(f&&!f.getAttribute('src'))f.setAttribute('src','https://drive.google.com/file/d/1r06wOZbICcU4xMc6v4ZYzzMKRQZ_fqeJ/preview')});
(function(){var tw=document.querySelector('.tl2w'),fl=tw.querySelector('.tl2-fill'),ev=tw.querySelectorAll('.ev');
function tu(){var r=tw.getBoundingClientRect(),y=innerHeight*.6,h=Math.max(0,Math.min(r.height,y-r.top));fl.style.height=h+'px';ev.forEach(function(e){var n=e.querySelector('.evn').getBoundingClientRect();e.classList.toggle('on',n.top+21<y)})}
addEventListener('scroll',tu,{passive:true});addEventListener('resize',tu);tu();
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});ev.forEach(function(e){io.observe(e)})}else{ev.forEach(function(e){e.classList.add('in')})}})();
