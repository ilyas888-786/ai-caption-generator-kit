const $=id=>document.getElementById(id);
const T={Fun:["POV: you found {t} and your day just got 10x better 😍","Nobody talks about {t} enough… so I will. You're welcome 😉","Warning: {t} may cause sudden happiness ⚡","Tell me you love {t} without telling me you love {t} 👀"],
Professional:["Introducing {t} — built for people who value quality and results.","Three reasons professionals choose {t}: quality, consistency, trust.","We made {t} simple, reliable and ready for your goals."],
Emotional:["Some things are made with hands. {t} is made with heart ❤️","Behind every {t} there is a story worth telling.","For the moments that matter, choose {t}."],
Sales:["Limited offer on {t} — quality you can see, price you'll love. Order today!","Your upgrade is here: {t}. Tap the link before stock runs out 🔥","Join happy customers who switched to {t}. Link in bio."]};
const TAGS={Instagram:"#instagood #viral #trending #smallbusiness #love",TikTok:"#fyp #viral #tiktokmademebuyit #trending",Facebook:"#community #supportlocal #quality",X:"#trending #mustsee",LinkedIn:"#business #growth #professional"};
function hashtags(t,p){const base=t.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ').filter(Boolean).map(w=>'#'+w).join(' ');return base+' '+TAGS[p];}
function gen(){const t=$('topic').value.trim()||'our product',tone=$('tone').value,p=$('plat').value;
 const caps=T[tone].map(x=>x.replaceAll('{t}',t)+'\n'+hashtags(t,p));
 $('out').innerHTML=caps.map(c=>`<div class="item"><p style="white-space:pre-line">${c}</p><button onclick="copyC(this)" data-c="${encodeURIComponent(c)}">Copy</button><button class="ghost" onclick="saveF(this)" data-c="${encodeURIComponent(c)}">Save</button></div>`).join('');}
function copyC(b){navigator.clipboard.writeText(decodeURIComponent(b.dataset.c));b.textContent='Copied ✓';}
function saveF(b){let f=JSON.parse(localStorage.getItem('cap-favs')||'[]');f.unshift(decodeURIComponent(b.dataset.c));localStorage.setItem('cap-favs',JSON.stringify(f.slice(0,20)));renderFavs();}
function renderFavs(){const f=JSON.parse(localStorage.getItem('cap-favs')||'[]');$('favs').innerHTML=f.length?f.map(c=>`<div class="item" style="white-space:pre-line">${c}</div>`).join(''):'<p>No favorites yet.</p>';}
renderFavs();
