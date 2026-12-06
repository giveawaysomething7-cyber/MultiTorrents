const qs = s => document.querySelector(s);
const fields = ['providers', 'types', 'qualities'];
for (const q of ['2160p','1080p','720p','480p','Unknown']) {
  const label = document.createElement('label');
  label.textContent = q === '2160p' ? '4K / 2160p' : q;
  const input = document.createElement('input');
  Object.assign(input,{type:'checkbox',name:'qualities',value:q,checked:true});
  label.append(input);
  qs('#quality').append(label);
}
try {
  const token = location.pathname.split('/')[1];
  if (token && token !== 'configure') {
    const raw = token.replace(/-/g,'+').replace(/_/g,'/');
    const c = JSON.parse(atob(raw.padEnd(Math.ceil(raw.length/4)*4,'=')));
    for (const name of fields) {
      if (Array.isArray(c[name])) document.querySelectorAll(`input[name="${name}"]`).forEach(i => i.checked=c[name].includes(i.value));
    }
    if (['quality','size','seeders'].includes(c.sort)) qs('#sort').value=c.sort;
  }
} catch {}
const install=qs('#install'), deep=qs('#url'), https=qs('#https-url'), message=qs('#message');
function update() {
  const c=Object.fromEntries(fields.map(n=>[n,[...document.querySelectorAll(`input[name="${n}"]:checked`)].map(i=>i.value)]));
  c.sort=qs('#sort').value;
  const ok=fields.every(k=>c[k].length>0);
  const token=btoa(JSON.stringify(c)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const isDefault=c.providers.length===4&&c.types.length===2&&c.qualities.length===5&&c.sort==='seeders';
  const url=new URL(isDefault?'/manifest.json':'/'+token+'/manifest.json',location.origin).href;
  const stremio=url.replace(/^https?:\/\//,'stremio://');
  deep.value=ok?stremio:'';
  https.value=ok?url:'';
  message.textContent=ok?'':'Select at least one option in each group.';
  qs('#copy').disabled=!ok;
  qs('#copy-https').disabled=!ok;
  install.setAttribute('aria-disabled',String(!ok));
  if(ok)install.href=stremio;else install.removeAttribute('href');
}
async function copyField(field) {
  if(!field.value)return;
  try {
    await navigator.clipboard.writeText(field.value);
    message.textContent='Link copied!';
  } catch {
    field.focus();
    field.select();
    field.setSelectionRange(0,field.value.length);
    message.textContent='Automatic copying is unavailable. Copy the selected link manually.';
  }
}
qs('#copy').addEventListener('click',()=>copyField(deep));
qs('#copy-https').addEventListener('click',()=>copyField(https));
document.addEventListener('change',e=>{if(e.target.matches('input[type="checkbox"],select'))update();});
update();

const tv=qs('#tv-url');tv.value=new URL('/manifest.json',location.origin).href;qs('#tv-install').href=tv.value.replace(/^https?:\/\//,'stremio://');qs('#copy-tv').addEventListener('click',()=>copyField(tv));
