(function(){
var cvs=document.querySelectorAll('canvas.net');if(!cvs.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
cvs.forEach(function(c){var x=c.getContext('2d'),W,H,P=[],mx=-999,my=-999,vis=true,dpr=Math.min(devicePixelRatio,2);
function col(){return getComputedStyle(document.documentElement).getPropertyValue('--copper').trim()||'#C85A32'}
function size(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(W*H/9000);P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
size();addEventListener('resize',size);
c.parentNode.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
c.parentNode.addEventListener('pointerleave',function(){mx=my=-999});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
function f(){requestAnimationFrame(f);if(!vis)return;x.clearRect(0,0,W,H);var k=col();x.fillStyle=k;x.strokeStyle=k;
for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
var dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*1.2;p.y+=dy/d*1.2}
x.globalAlpha=.55;x.fillRect(p.x-1,p.y-1,2.4,2.4);
for(var j=i+1;j<P.length;j++){var q=P[j],l=Math.hypot(p.x-q.x,p.y-q.y);if(l<110){x.globalAlpha=(1-l/110)*.3;x.lineWidth=.7;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}
x.globalAlpha=1}
f()})})();
