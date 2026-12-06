// Isolated synthetic index preview. No external requests or playable links.
export const providers = [
  ['YTS','movie'], ['EZTV','series,anime'], ['1337x','movie,series,anime'],
  ['TorrentCSV','movie,series,anime'], ['1lou','movie,series,anime'], ['Nyaa','movie,series,anime'],
  ['Sk-CzTorrent','movie,series'], ['1TamilBlasters','movie,series,anime'], ['LimeTorrent','movie,series,anime'],
  ['1TamilMV','movie,series,anime'], ['RARBG','movie,series,anime'], ['Knaben','movie,series,anime'],
  ['ThePirateBay','movie,series,anime'], ['KickassTorrents','movie,series,anime'], ['AnimeTosho','series,anime'],
  ['ExtremlymTorrents','movie,series,anime'], ['YggTorrent','movie,series,anime'], ['TokyoTosho','movie,series,anime'],
  ['Rutor','movie,series,anime'], ['Rutracker','movie,series,anime'], ['Torrent9','movie,series,anime'],
  ['ilCorSaRoNeRo','movie,series,anime'], ['Manual','movie,series,anime']
];
const qualities=['2160p','1080p','720p'];
const types=['movie','series','anime'];
export function demoResults(params=new URLSearchParams()){
  const selected=params.getAll('provider');
  const type=params.get('type');
  const quality=params.get('quality');
  const sort=params.get('sort');
  const rows=providers.flatMap(([provider,supported],i)=>supported.split(',').flatMap((kind,j)=>qualities.map((q,k)=>({
    provider,type:kind,quality:q,title:'Synthetic test title',seeders:10+((i*37+j*17+k*23)%160),sizeMB:3000-k*1100,simulated:true
  }))));
  return rows.filter(r=>(!params.has('apply')||selected.includes(r.provider))&&(!types.includes(type)||r.type===type)&&(!qualities.includes(quality)||r.quality===quality)).sort((a,b)=>sort==='size'?b.sizeMB-a.sizeMB:sort==='quality'?qualities.indexOf(a.quality)-qualities.indexOf(b.quality):b.seeders-a.seeders);
}
export function demoPage(params=new URLSearchParams()){
  const rows=demoResults(params);
  const selected=params.getAll('provider');
  const opts=(name,items)=>'<select name="'+name+'">'+items.map(([value,label])=>'<option value="'+value+'"'+(params.get(name)===value?' selected':'')+'>'+label+'</option>').join('')+'</select>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>MultiTorrents — Mock indexes</title><link rel="icon" type="image/webp" href="/logo.webp"><link rel="stylesheet" href="/style.css"></head><body><main><header class="demo-header"><img class="logo" src="/logo.webp" width="80" height="80" alt="MultiTorrents"><h1>Mock indexes</h1></header><p>SIMULATION ONLY. All titles, sizes and seeder counts are fictional. No external index is connected. Nothing here can be played.</p><form action="/demo" method="get"><input type="hidden" name="apply" value="1"><h2>Content type</h2>'+opts('type',[['all','All'],...types.map(x=>[x,x])])+'<h2>Quality</h2>'+opts('quality',[['all','All'],...qualities.map(x=>[x,x])])+'<h2>Sort</h2>'+opts('sort',[['seeders','Seeders'],['size','Size'],['quality','Quality']])+'<h2>Mock providers</h2><section>'+providers.map(([name,kinds])=>'<label><span class="provider-heading"><span class="provider-mark" aria-hidden="true">'+name.slice(0,2).toUpperCase()+'</span><span>'+name+'<small>'+kinds+' · simulation only</small></span></span><input type="checkbox" name="provider" value="'+name+'"'+(!params.has('apply')||selected.includes(name)?' checked':'')+'></label>').join('')+'</section><button type="submit">Apply filters</button></form><h2>'+rows.length+' simulated results</h2><section>'+rows.slice(0,250).map(r=>'<label><span><strong>'+r.provider+' · '+r.quality+'</strong><small>'+r.type+' · '+r.seeders+' fake seeders · '+r.sizeMB+' MB</small></span>DEMO</label>').join('')+'</section><p><a href="/configure">Return to real addon configuration</a></p></main></body></html>';
}
