const indexUrl='https://download.blender.org/demo/movies/BBB/';
const title='Big Buck Bunny — © 2008 Blender Foundation / www.bigbuckbunny.org';
const source='https://peach.blender.org/download/';
export function parseBlenderIndex(html){
  const names=new Set();
  for(const m of html.matchAll(/href\s*=\s*["'](bbb_sunflower_(?:2160p|1080p|720p|480p)_(?:30|60)fps_normal\.mp4)["']/gi))names.add(m[1]);
  return [...names].map(name=>({provider:'blender',type:'movie',id:'tt1254207',title:title+' — '+name.match(/(30|60)fps/)[0],quality:name.match(/\d+p/)[0],url:new URL(name,indexUrl).href,license:'CC-BY-3.0',source}));
}
export function makeBlenderProvider(fetcher=fetch){
  let cached=[],expires=0,pending=null;
  return async function lookup(type,id){
    if(type!=='movie'||id!=='tt1254207')return [];
    if(Date.now()<expires)return cached;
    if(pending)return pending;
    pending=(async()=>{try{
      const response=await fetcher(indexUrl,{signal:AbortSignal.timeout(3500),redirect:'error'});
      if(!response.ok)throw Error('Index unavailable');
      const length=Number(response.headers.get('content-length'));
      if(length>500000)throw Error('Index too large');
      const reader=response.body.getReader();let total=0;const chunks=[];
      try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>500000)throw Error('Index too large');chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
      const parsed=parseBlenderIndex(Buffer.concat(chunks).toString('utf8'));
      if(parsed.length){cached=parsed;expires=Date.now()+600000;}else{expires=Date.now()+60000;}
      return cached;
    }catch{expires=Date.now()+60000;return cached;}finally{pending=null;}})();
    return pending;
  };
}
