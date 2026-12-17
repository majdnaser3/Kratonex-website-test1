(function(){
var cv=document.getElementById('scene');if(!cv||!window.THREE)return;
var T=THREE,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,ren;
try{ren=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
ren.setPixelRatio(Math.min(devicePixelRatio,2));
function setClearColorFromTheme(){var theme=document.documentElement.getAttribute('data-theme');if(theme==='light'){ren.setClearColor(0xF4F1EA,1);}else{ren.setClearColor(0x141615,1);}}setClearColorFromTheme();
var sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,1,1000);cam.position.set(0,0,250);
function shape(p){var s=new T.Shape();p.forEach(function(q,i){var x=q[0]-61,y=60-q[1];i?s.lineTo(x,y):s.moveTo(x,y)});return s}
var P=[[[30,18],[42,18],[42,102],[20,102],[20,28]],[[50,44],[76,18],[102,18],[68,52],[50,52]],[[50,68],[68,68],[102,102],[76,102],[50,76]]];
var mat=new T.MeshStandardMaterial({color:0xCFCABD,roughness:.6,metalness:.05});
var pinMat=new T.MeshStandardMaterial({color:0xD96B43,roughness:.35,metalness:.2,emissive:0x2a1005});
var g=new T.Group(),parts=[],dirs=[[-1,.4,0],[1,1,0],[1,-1,0]];
P.forEach(function(p,i){var geo=new T.ExtrudeGeometry(shape(p),{depth:12,bevelEnabled:false}),m=new T.Mesh(geo,mat);
m.add(new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0x141615})));m.userData.d=dirs[i];g.add(m);parts.push(m)});
var pg=new T.BoxGeometry(18,8,20),pin=new T.Mesh(pg,pinMat);pin.position.set(46+9-61,60-60,6);g.add(pin);
g.position.z=-6;sc.add(g);
sc.add(new T.AmbientLight(0xffffff,.32));var dl=new T.DirectionalLight(0xffffff,.65);dl.position.set(60,80,120);sc.add(dl);
var pl=new T.PointLight(0xD96B43,.9,500);pl.position.set(-80,-40,80);sc.add(pl);
var N=500,pos=new Float32Array(N*3);for(var i=0;i<N*3;i++)pos[i]=(Math.random()-.5)*(i%3===2?200:420);
var pts=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(pos,3)),new T.PointsMaterial({color:0xD96B43,size:1.1,transparent:true,opacity:.45}));sc.add(pts);
var grid=new T.GridHelper(500,30,0x2A2E2B,0x1d201e);grid.position.y=-70;grid.rotation.x=.12;grid.material.transparent=true;sc.add(grid);
function updateSceneFromTheme(){var theme=document.documentElement.getAttribute('data-theme');setClearColorFromTheme();grid.material.opacity=(theme==='light'?0.2:1.0);}updateSceneFromTheme();
var obs=new MutationObserver(updateSceneFromTheme);obs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
var mx=0,my=0,sy=0,t0=performance.now(),vis=true,wide=true;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
addEventListener('scroll',function(){sy=Math.min(scrollY/innerHeight,1)},{passive:true});
function size(){var w=cv.clientWidth,h=cv.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();wide=w/h>1.15;g.position.x=wide?62:0;g.position.y=wide?0:-88;var s=wide?1:.62;g.scale.set(s,s,s)}
addEventListener('resize',size);size();
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
function ease(x){return 1-Math.pow(1-x,3)}
function frame(now){requestAnimationFrame(frame);if(!vis)return;
var t=(now-t0)/1000,a=reduce?1:Math.min(t/2.2,1),k=ease(a);
parts.forEach(function(m,i){var d=m.userData.d,o=(1-ease(Math.min(Math.max((t-i*.15)/1.6,0),1)))*(reduce?0:90);m.position.set(d[0]*o,d[1]*o,0);m.position.z=-6*(1-0)})
pin.position.y=(1-ease(Math.min(Math.max((t-1.4)/.9,0),1)))*(reduce?0:80);
var ry=reduce?0:Math.sin(t*.35)*.35+mx*.6-sy*.8,rx=reduce?0:my*.35+sy*.3;
g.rotation.y+=(ry-g.rotation.y)*.06;g.rotation.x+=(rx-g.rotation.x)*.06;
pts.rotation.y=reduce?0:t*.02;grid.position.z=reduce?0:(t*4)%16.7*0;
ren.render(sc,cam)}
requestAnimationFrame(frame);
})();