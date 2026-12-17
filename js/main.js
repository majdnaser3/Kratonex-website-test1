(function(){
var root=document.documentElement,$=function(s){return document.querySelector(s)};
$('#theme').addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('kx-theme',n)}catch(e){}});
var m=$('#menu'),nav=$('#nav');m.addEventListener('click',function(){var o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o)});
if(matchMedia('(pointer:fine)').matches){
document.querySelectorAll('.tilt').forEach(function(c){
c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*8)+'deg');c.style.setProperty('--rx',(-y*8)+'deg')});
c.addEventListener('pointerleave',function(){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')})})}

var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// split headings into masked words
function split(el){Array.prototype.slice.call(el.childNodes).forEach(function(n){
if(n.nodeType===3){var f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(t){if(!t.trim()){f.appendChild(document.createTextNode(t));return}var w=document.createElement('span');w.className='w';var s=document.createElement('span');s.textContent=t;w.appendChild(s);f.appendChild(w)});n.replaceWith(f)}
else if(n.nodeType===1&&n.tagName==='EM'){var w=document.createElement('span');w.className='w';var s=document.createElement('span');n.replaceWith(w);s.appendChild(n);w.appendChild(s)}})}
document.querySelectorAll('.pagehead h1,.shead h2,.band h2').forEach(function(h){split(h);h.querySelectorAll('.w>span').forEach(function(s,i){s.style.transitionDelay=(i*70)+'ms'})});
// scroll reveal with stagger
var sel='.card,.cell,.node,.shead,.pagehead .kicker,.pagehead .lead,.steps li,.steps,.faq li,.band .split>*,.prose>*,.form>*,.side>*,.filters,.stats,.marq';
var items=document.querySelectorAll(sel+',.pagehead h1,.shead h2,.band h2');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll(sel).forEach(function(el){el.classList.add('rv');var sib=Array.prototype.indexOf.call(el.parentNode.children,el);if(el.classList.contains('card')||el.classList.contains('cell')||el.classList.contains('node'))el.style.transitionDelay=(Math.min(sib,6)*90)+'ms'});
items.forEach(function(el){io.observe(el)});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var t=+e.target.dataset.count,s=performance.now();(function tick(n){var p=Math.min((n-s)/1400,1);e.target.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)})(s)})},{threshold:.6});
document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
// scroll progress + parallax of hero copy
var pr=$('#prog');addEventListener('scroll',function(){var h=root.scrollHeight-innerHeight;pr.style.transform='scaleX('+(h>0?scrollY/h:0)+')'},{passive:true});
// spotlight on cards
document.querySelectorAll('.card,.glass').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
// magnetic buttons
if(!rm&&matchMedia('(pointer:fine)').matches)document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
// FAQ accordion
document.querySelectorAll('.faq button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=!li.classList.contains('open');document.querySelectorAll('.faq li.open').forEach(function(x){x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false')});if(o){li.classList.add('open');b.setAttribute('aria-expanded','true')}})});
// service filters
document.querySelectorAll('.filters .chip').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.filters .chip').forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;document.querySelectorAll('[data-tier]').forEach(function(c){var h=f!=='all'&&c.dataset.tier!==f;c.classList.toggle('hide',h);if(!h&&c.classList.contains('card')){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}})})});
// page transitions
var cur=$('.curtain');document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(https?:|mailto:)/.test(h)||a.target)return;a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||rm)return;e.preventDefault();cur.style.animation='';cur.classList.add('go');setTimeout(function(){location.href=h},520)})});
addEventListener('pageshow',function(e){if(e.persisted)cur.classList.remove('go')});

var f=$('#cform');if(!f)return;var st=$('#fstatus');
function say(t,c){st.textContent=t;st.className=c||''}
f.addEventListener('submit',function(e){
e.preventDefault();var d=Object.fromEntries(new FormData(f)),bad=null;
f.querySelectorAll('[required]').forEach(function(i){var v=!i.value.trim()||(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))||(i.minLength>0&&i.value.trim().length<i.minLength);i.setAttribute('aria-invalid',v);if(v&&!bad)bad=i});
if(bad){say('Check the highlighted fields. The message needs at least 20 characters.','err');bad.focus();return}
if(location.protocol==='file:'){say('The contact form needs the backend. Run backend/server.js and open http://localhost:3000, or host the site on a Node server.','err');return}
var b=f.querySelector('button');b.disabled=true;say('Sending...');
fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
.then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
.then(function(x){if(x.ok){f.reset();document.querySelector('.tick').classList.add('show');say('Message sent. We will reply by email.','ok')}else say(x.j.error||'Could not send your message.','err');b.disabled=false})
.catch(function(){say('The server could not be reached. Try again shortly.','err');b.disabled=false})});
})();
