// Kratonex site generator: renders public/*.html and data/content.json (zero dependencies).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), pub = root;
const GH = 'https://github.com/';

const mark = (c = '') => `<svg class="mark ${c}" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 18h12v84H20V28z"/><path d="M50 44l26-26h26L68 52H50z"/><path d="M50 68h18l34 34H76L50 76z"/><rect class="pin" x="46" y="56" width="18" height="8"/></svg>`;

// Content comes only from the team files. Nothing here is invented; each claim maps to a public repo or a stated skill.
const content = {
  services: [
    { tier: 'Core', name: 'Backend and APIs', text: 'ASP.NET Core, Django and Spring Boot services with clean architecture, JWT authentication and documented endpoints.', tags: ['C#', 'Django REST', 'Spring Boot', 'SQL Server', 'PostgreSQL'], lead: 'Jubair, Kenan' },
    { tier: 'Core', name: 'Data warehousing', text: 'Layered ETL from ERP and CRM exports into star-schema warehouses on SQL Server.', tags: ['Bronze / Silver / Gold', 'ETL', 'Star schema'], lead: 'Jubair' },
    { tier: 'Core', name: 'Animated and cinematic web', text: 'Bilingual Arabic and English sites with motion, sound, video and WebGL scenes.', tags: ['HTML / CSS / JS', 'WebGL', 'RTL'], lead: 'Waeven' },
    { tier: 'Core', name: 'Dashboards and Web3 interfaces', text: 'Wallet-connected trading screens and risk dashboards with positions, alerts and multi-chain support.', tags: ['Privy', 'Uniswap V3', 'ethers'], lead: 'Waeven' },
    { tier: 'Core', name: 'Self-hosted infrastructure', text: 'Ubuntu servers, multi-user cloud storage and the web, Windows and Android clients that talk to them.', tags: ['Linux', 'SSH', 'Networking'], lead: 'Majd' },
    { tier: 'Core', name: 'Network design and security', text: 'Campus and WAN designs with VLANs, HSRP, OSPF, GRE tunnels and ACL segmentation, including IPv6. Designed and simulated in Cisco Packet Tracer.', tags: ['VLAN', 'OSPF / OSPFv3', 'ACLs', 'IPv6'], lead: 'Obai' },
    { tier: 'Building', name: 'Full-stack web applications', text: 'End-to-end products from data model to interface, across Angular, React and Django or Spring Boot.', tags: ['Angular', 'React', 'TypeScript'], lead: 'Kenan, Feras' },
    { tier: 'Building', name: 'Desktop applications', text: 'Windows and cross-platform tools in Python with Flet and SQLite, and in .NET.', tags: ['Flet', 'SQLite', '.NET MAUI'], lead: 'Majd' },
    { tier: 'Building', name: 'Applied AI and local LLMs', text: 'Offline-first assistants and machine learning features. In active development, with no deployed client system yet.', tags: ['TensorFlow', 'Local LLMs', 'Computer vision'], lead: 'Majd, Kenan' },
    { tier: 'Building', name: 'Code-driven video', text: 'Programmatic explainers and short-form video using edge-tts, Blender, FFmpeg and Remotion.', tags: ['Remotion', 'Blender', 'FFmpeg'], lead: 'Majd, Waeven' }
  ],
  work: [
    { name: 'Ubuntu Server Project', who: 'Majd', text: 'A self-hosted personal cloud with multi-user file storage and web, Windows and Android clients.', tags: ['Linux', 'Self-hosted'], repo: 'majdnaser3/ubuntu-server-project' },
    { name: 'Customer Management System', who: 'Majd', text: 'A desktop app to add, search, edit and delete customers, built with Python, Flet and SQLite.', tags: ['Python', 'Flet', 'SQLite'], repo: 'majdnaser3/01_Customer_Management_System' },
    { name: 'SQL Data Warehouse', who: 'Jubair', text: 'Bronze, Silver and Gold layers with ETL and a star schema, built from ERP and CRM CSV files.', tags: ['SQL Server', 'ETL'], repo: 'JubeirMorad/SQL-Data-Warehouse-Project' },
    { name: 'YourWay', who: 'Jubair', text: 'A platform for scholarships, training, volunteering and jobs on ASP.NET Core, SQL Server, CQRS and JWT. The public repository holds documentation only, because the source is confidential.', tags: ['ASP.NET Core', 'CQRS', 'Docker'], repo: 'JubeirMorad/YourWay--Backend-Project' },
    { name: 'Town Center', who: 'Waeven', text: 'A bilingual Arabic and English website for Town Center, Damascus: 13 pages with photography and video.', tags: ['HTML / CSS / JS', 'RTL'], repo: 'xrysmond/towncenter' },
    { name: 'Obsideum', who: 'Waeven', text: 'A trading interface on Uniswap V3 and Privy across eight chains, built for ETHOnline 2026.', tags: ['Web3', 'Privy'], repo: 'xrysmond/obsideum' },
    { name: 'Eyeahead', who: 'Waeven', text: 'A dashboard front end for positions, wallet, exits, risk and alerts, written as plain JavaScript modules.', tags: ['Dashboard', 'JavaScript'], repo: 'xrysmond/eyeahead' },
    { name: 'Unchained9', who: 'Waeven', text: 'An animated presentation site with sound effects.', tags: ['Motion', 'Audio'], repo: 'xrysmond/unchained9' }
  ],
  team: [
    { name: 'Majd Nasser', role: 'CEO and Founder', text: 'About five years of programming across software, AI, automation, infrastructure and hardware. Leads strategy, clients and infrastructure.', skills: ['Python', 'C#', 'Linux', 'Arduino', 'ML'], gh: 'majdnaser3' },
    { name: 'Kenan Altawel', role: 'CTO', text: 'Fourth-year IT Engineering student at Damascus University, specialising in AI. Full-stack across Spring Boot, Angular, Django and Laravel.', skills: ['Java', 'Angular', 'Django', 'PostgreSQL'], gh: 'Kenan-Altawel' },
    { name: 'Jubair Morad', role: 'Backend Developer', text: 'Self-taught .NET backend developer, freelancing since March 2026. Clean Architecture, CQRS, SQL Server and JWT.', skills: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Docker'], gh: 'JubeirMorad' },
    { name: 'Waeven Xrysmond', role: 'Creative and Frontend', text: 'Content, social media, video editing, 3D and frontend. Ten public web repositories in 2026, from cinematic sites to dashboards.', skills: ['Frontend', 'Motion', '3D', 'Video'], gh: 'xrysmond' },
    { name: 'Obai', role: 'Security and Operations', text: 'Network engineering with hands-on Cisco work: redundant campus design, WAN tunnels, IPv6 and ACL-based segmentation.', skills: ['Cisco', 'OSPF', 'HSRP', 'ACLs'], gh: 'obai07' },
    { name: 'Feras Obeid', role: 'Frontend and Full-Stack', text: 'Informatics Engineering student with 30 public repositories in C# and TypeScript. Working through DevOps and penetration testing courses.', skills: ['C#', 'TypeScript', 'Angular', 'REST'], gh: 'fares2718' }
  ],
  steps: [
    ['Understand', 'We start with the problem, the users and the constraints, then write down what will and will not be built.'],
    ['Design', 'Data model, API contract and interface are agreed before the build begins.'],
    ['Build', 'Short iterations, working software at each step and source control from day one.'],
    ['Hand over', 'Deployment, documentation and a clear owner for every part of the system.']
  ]
};

const nav = [['index', 'Home'], ['services', 'Services'], ['work', 'Work'], ['team', 'Team'], ['contact', 'Contact']];
const href = k => k + '.html';

const layout = (key, title, desc, body, opts = {}) => `<!DOCTYPE html>
<html lang="en" data-theme="${opts.dark ? 'dark' : 'light'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title === 'Kratonex' ? 'Kratonex | Software engineering studio' : title + ' | Kratonex'}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title} | Kratonex"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
<meta name="theme-color" content="#141615">${opts.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/site.css">
<script src="js/theme.js"></script>
</head>
<body data-page="${key}"><i id="prog"></i><div class="curtain" aria-hidden="true">${mark("big")}</div>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap bar">
<a class="brand" href="index.html" aria-label="Kratonex home">${mark()}<span>Kratonex</span></a>
<nav id="nav" aria-label="Primary">${nav.map(([k, n]) => `<a href="${href(k)}"${k === key ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
<div class="ctl"><button id="theme" class="chip" type="button" aria-label="Toggle colour theme">Theme</button><button id="menu" class="chip menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap fgrid">
<div>${mark('big')}<p class="fnote">Engineering for the parts that carry the load.</p></div>
<div><h3>Pages</h3>${nav.map(([k, n]) => `<a href="${href(k)}">${n}</a>`).join('')}</div>
<div><h3>Elsewhere</h3><a href="${GH}majdnaser3">GitHub: Majd</a><a href="privacy.html">Privacy</a></div>
</div><div class="wrap legal"><span>&copy; 2026 Kratonex</span><span>Syria-based team, working remotely</span></div></footer>
<script src="js/main.js" defer></script><script src="js/net.js" defer></script>${opts.three ? '<script src="vendor/three.min.js" defer></script><script src="js/scene.js" defer></script>' : ''}
</body></html>`;

const techs=['ASP.NET Core','Django','Spring Boot','SQL Server','PostgreSQL','Angular','React','Three.js','Python','Linux','Docker','Cisco','OSPF','Flet','TensorFlow','Remotion'];
const marquee=`<div class="marq" aria-hidden="true"><div class="track">${[0,1].map(()=>techs.map(t=>`<span>${t}</span>`).join('')).join('')}</div></div>`;
const stats=`<section class="sec stats"><div class="wrap grid4">${[[6,'People on the team'],[8,'Public projects'],[10,'Services listed'],[4,'Steps in every engagement']].map(([n,l])=>`<div class="cell"><b class="num" data-count="${n}">0</b><span>${l}</span></div>`).join('')}</div></section>`;
const viz={
 api:'<div class="viz term"><p>POST /api/contact</p><p class="ok">201 Created</p><p>GET /api/health</p><p class="ok">200 OK</p></div>',
 web:'<div class="viz eq">'+Array.from({length:14},(_,i)=>'<i></i>').join('')+'</div>',
 net:'<div class="viz"><svg viewBox="0 0 200 80" class="netsvg"><path d="M30 40L100 14L170 40L100 66Z M100 14V66"/><circle cx="30" cy="40" r="5"/><circle cx="100" cy="14" r="5"/><circle cx="170" cy="40" r="5"/><circle cx="100" cy="66" r="5"/></svg></div>',
 ai:'<div class="viz dots">'+Array.from({length:40},(_,i)=>'<i></i>').join('')+'</div>'};
const bento=[['Backend and data','APIs, databases and warehouses on .NET, Django and Spring Boot.','api','b1'],['Web and motion','Bilingual, animated sites and dashboards with WebGL where it earns its place.','web','b2'],['Infrastructure and security','Linux servers, self-hosting and network design with segmented access.','net','b3'],['Applied AI','Local and offline-first assistants, now in active development.','ai','b4']];
const stack=`<section class="sec"><div class="wrap"><div class="shead"><h2>One team across the <em>whole stack</em></h2><p>An illustration of how the pieces connect, and who owns each one.</p></div>
<div class="flow">${[['Interface','Waeven, Feras'],['API','Jubair, Kenan'],['Data','Jubair'],['Infrastructure','Majd, Obai']].map(([a,c],i)=>`<div class="node"><span>0${i+1}</span><h3>${a}</h3><p>${c}</p></div>`).join('<div class="wire"><i></i></div>')}</div></div></section>`;
const faqs=[['What does Kratonex build?','Backend systems and APIs, data warehouses, animated web experiences and dashboards, self-hosted infrastructure, network designs and applied AI features.'],['Do you work in Arabic as well as English?','Yes. The team has built bilingual Arabic and English sites with right-to-left layouts. See the Town Center project on the Work page.'],['Where is the team based, and do you work remotely?','The team is Syria-based and works remotely.'],['Can I see real code?','Every project on the Work page links to its public repository. One of them, YourWay, holds documentation only because its source is confidential.'],['How do I start?','Send a message through the contact form describing your goal, deadline and any system the project has to connect to.']];
const faq=`<section class="sec alt"><div class="wrap fq"><div class="shead"><h2>Common <em>questions</em></h2></div><ul class="faq">${faqs.map(([q,a],i)=>`<li><button type="button" aria-expanded="false"><span>0${i+1}</span>${q}<i></i></button><div><p>${a}</p></div></li>`).join('')}</ul></div></section>`;
const cta = `<section class="band"><div class="wrap split"><h2>Have a system that needs to <em>hold up?</em> Tell us about it.</h2><a class="btn" href="contact.html">Start a project</a></div></section>`;
const tags = a => `<ul class="tags">${a.map(t => `<li>${t}</li>`).join('')}</ul>`;
const workCard = w => `<article class="card"><b class="idx">${String(content.work.indexOf(w)+1).padStart(2,"0")}</b><div class="meta"><span>${w.who}</span><span>Public repository</span></div><h3>${w.name}</h3><p>${w.text}</p>${tags(w.tags)}<a class="more" href="${GH}${w.repo}" rel="noopener" target="_blank">View on GitHub</a></article>`;
const svcCard = s => `<article class="card" data-tier="${s.tier}"><div class="meta"><span class="tier ${s.tier}">${s.tier}</span><span>Lead: ${s.lead}</span></div><h3>${s.name}</h3><p>${s.text}</p>${tags(s.tags)}</article>`;
const teamCard = m => `<article class="card tilt"><div class="avatar" aria-hidden="true">${m.name.split(' ').map(x => x[0]).slice(0, 2).join('')}</div><h3>${m.name}</h3><p class="role">${m.role}</p><p>${m.text}</p>${tags(m.skills)}<a class="more" href="${GH}${m.gh}" rel="noopener" target="_blank">GitHub: ${m.gh}</a></article>`;
const head = (t, lead) => `<section class="pagehead"><canvas class="net" aria-hidden="true"></canvas><div class="wrap"><p class="kicker">${({Services:"What we do","Public work":"Projects","The team":"People",Contact:"Get in touch",Privacy:"Legal"})[t]||t}</p><h1>${t}</h1><p class="lead">${lead}</p></div></section>`;

const pages = {};
pages.index = layout('index', 'Kratonex', 'Kratonex is a six-person engineering team building backend systems, animated web experiences, infrastructure and applied AI.', `
<section class="hero"><canvas id="scene" aria-hidden="true"></canvas>
<div class="wrap herocopy"><p class="kicker">Software engineering studio</p>
<h1>Software built to <em>carry the load.</em></h1>
<p class="lead">Kratonex is a six-person team of developers, a network engineer and a creative. We build the backend, the interface and the infrastructure under it.</p>
<div class="actions"><a class="btn" href="contact.html">Start a project</a><a class="btn ghost" href="work.html">See public work</a></div></div>
<i class="scrollcue"></i><noscript><div class="wrap herofall">${mark('big')}</div></noscript></section>
${marquee}
<section class="sec"><div class="wrap"><div class="shead"><h2>What we <em>build</em></h2><p>Four disciplines, one team. Each has a named lead.</p></div>
<div class="bento">${bento.map(([a,t,v,c])=>`<div class="cell glass ${c}"><h3>${a}</h3><p>${t}</p>${viz[v]}</div>`).join('')}</div><p class="center"><a class="more" href="services.html">All services</a></p></div></section>
${stats}${stack}
<section class="sec alt"><div class="wrap"><div class="shead"><h2>Public work</h2><p>Every project below links to its public repository.</p></div>
<div class="grid3">${content.work.slice(0, 3).map(workCard).join('')}</div><p class="center"><a class="more" href="work.html">All projects</a></p></div></section>
<section class="sec"><div class="wrap"><div class="shead"><h2>How an engagement runs</h2></div>
<ol class="steps">${content.steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
${faq}${cta}`, { dark: true, three: true });

pages.services = layout('services', 'Services', 'Backend, data, web, infrastructure and applied AI services from the Kratonex team.', head('Services', 'Core services have public code or delivered work behind them. Building services are capabilities the team is actively developing.') + `
<section class="sec"><div class="wrap"><div class="filters" role="group" aria-label="Filter services"><button class="chip on" data-f="all">All</button><button class="chip" data-f="Core">Core</button><button class="chip" data-f="Building">Building</button></div><div class="shead" data-tier="Core"><h2>Core</h2></div><div class="grid3">${content.services.filter(s => s.tier === 'Core').map(svcCard).join('')}</div>
<div class="shead gap" data-tier="Building"><h2>Building</h2></div><div class="grid3">${content.services.filter(s => s.tier === 'Building').map(svcCard).join('')}</div></div></section>${cta}`);

pages.work = layout('work', 'Work', 'Public repositories from the Kratonex team, with honest notes on what each one is.', head('Public work', 'Everything here is public and linked. A repository shows what was built, not who paid for it, so we only describe what the code contains.') + `
<section class="sec"><div class="wrap grid3">${content.work.map(workCard).join('')}</div></section>${cta}`);

pages.team = layout('team', 'Team', 'Meet the six people behind Kratonex.', head('The team', 'Six people, each with a clear area of ownership.') + `
<section class="sec"><div class="wrap grid3">${content.team.map(teamCard).join('')}</div></section>${cta}`);

pages.contact = layout('contact', 'Contact', 'Tell Kratonex about your project.', head('Contact', 'Describe what you need. A member of the team replies by email.') + `
<section class="sec"><div class="wrap cgrid">
<form id="cform" class="form" novalidate>
<label>Name<input name="name" required maxlength="100" autocomplete="name"></label>
<label>Email<input name="email" type="email" required maxlength="160" autocomplete="email"></label>
<label>Company <span class="opt">optional</span><input name="company" maxlength="120" autocomplete="organization"></label>
<label>Project type<select name="type" required><option value="">Choose one</option><option>Backend or API</option><option>Website or web app</option><option>Dashboard</option><option>Infrastructure or network</option><option>AI feature</option><option>Something else</option></select></label>
<label>What do you need built?<textarea name="message" rows="6" required minlength="20" maxlength="4000"></textarea></label>
<label class="hp" aria-hidden="true">Leave empty<input name="website" tabindex="-1" autocomplete="off"></label>
<button class="btn" type="submit">Send message</button><p id="fstatus" role="status" aria-live="polite"></p><svg class="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg>
</form>
<aside class="side"><h3>Before you write</h3><p>Include your goal, your deadline and any system this must connect to. We read every message.</p><h3>Prefer to look first?</h3><p><a class="more" href="work.html">Browse public work</a></p></aside>
</div></section>`);

pages.privacy = layout('privacy', 'Privacy', 'How Kratonex handles contact form data.', head('Privacy', 'What happens to the information you send us.') + `
<section class="sec"><div class="wrap prose"><h2>What we collect</h2><p>The contact form stores your name, email, optional company, project type and message, plus the time you sent it and a one-way hash of your IP address used only for rate limiting.</p><h2>What we do with it</h2><p>We use it to reply to you. We do not sell it, share it or use it for advertising.</p><h2>Cookies and tracking</h2><p>This site sets no cookies and runs no analytics. Your theme choice is kept in your browser's local storage.</p><h2>Deleting your data</h2><p>Send a message through the <a href="contact.html">contact form</a> and ask us to delete yours.</p></div></section>`);

pages['404'] = layout('404', 'Page not found', 'This page does not exist.', head('Page not found', 'The address you followed does not exist or has moved.') + `<section class="sec"><div class="wrap"><a class="btn" href="index.html">Back to home</a></div></section>`, { noindex: true });

fs.mkdirSync(path.join(pub, 'img'), { recursive: true });
for (const [k, v] of Object.entries(pages)) fs.writeFileSync(path.join(pub, k + '.html'), v);
fs.writeFileSync(path.join(pub, 'img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#141615"/><g fill="#F4F1EA"><path d="M30 18h12v84H20V28z"/><path d="M50 44l26-26h26L68 52H50z"/><path d="M50 68h18l34 34H76L50 76z"/></g><rect x="46" y="56" width="18" height="8" fill="#C85A32"/></svg>`);
fs.writeFileSync(path.join(pub, 'robots.txt'), 'User-agent: *\nAllow: /\n');
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'data/content.json'), JSON.stringify({ services: content.services, work: content.work, team: content.team }, null, 2));
console.log('Built', Object.keys(pages).length, 'pages');
