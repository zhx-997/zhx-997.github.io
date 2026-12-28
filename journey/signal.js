/* Independently decodable ranges of one fragmented MP4. The first range
 * includes the initialization segment. Keep a single decoder and timebase
 * across cuts. On browsers without MSE, concatenate the same bytes in order. */
window.attachJourney=function(video,position,ready,unavailable){
 'use strict';
 const files=['0.mp4','11.m4s','32.m4s','47.m4s','57.m4s'];
 const starts=[0,11,32,47,57.05],sizes=[2639567,4815687,6257058,5475644,2465498];
 const codec='video/mp4; codecs="avc1.64001f"';
 const parts=[],done=new Set();
 let url,source,usingBlob=false;
 function load(i){
  if(!parts[i])parts[i]=(async()=>{
   for(let k=0;k<2;k++){
    try{
     const res=await fetch('journey/signal-'+files[i],{cache:k?'reload':'default'});
     if(!res.ok)throw Error('HTTP '+res.status);
     const data=await res.arrayBuffer();
     if(data.byteLength!==sizes[i])throw Error('Truncated media range');
     return data
    }catch(e){if(k)throw e}
   }
  })();
  return parts[i]
 }
 function connect(obj){
  const old=url;url=URL.createObjectURL(obj);
  video.src=url;if(old)URL.revokeObjectURL(old);
  ready()
 }
 function fallback(){
  if(usingBlob){unavailable();return}
  usingBlob=true;
  Promise.all(files.map((_,i)=>load(i))).then(data=>{
   connect(new Blob(data,{type:'video/mp4'}));parts.length=0
  }).catch(unavailable)
 }
 function append(buffer,data){
  return new Promise((resolve,reject)=>{
   function finish(e){
    buffer.removeEventListener('updateend',finish);
    buffer.removeEventListener('error',finish);
    if(e.type==='error')reject(Error('Media append failed'));else resolve()
   }
   buffer.addEventListener('updateend',finish);
   buffer.addEventListener('error',finish);
   buffer.appendBuffer(data)
  })
 }
 async function stream(){
  try{
   const sb=source.addSourceBuffer(codec);
   source.duration=64;
   while(done.size<files.length&&!usingBlob){
    const want=starts.reduce((j,t,i)=>t<=position()?i:j,0);
    let next=done.size?want:0;
    while(done.has(next))next=(next+1)%files.length;
    const data=await load(next);
    if(usingBlob)return;
    await append(sb,data);done.add(next)
   }
   if(!usingBlob&&source.readyState==='open')source.endOfStream()
  }catch(e){if(!usingBlob)fallback()}
 }
 video.onerror=()=>{if(!usingBlob)fallback();else unavailable()};
 if(window.MediaSource?.isTypeSupported(codec)){
  try{
   source=new MediaSource();source.addEventListener('sourceopen',stream,{once:true});
   connect(source)
  }catch{fallback()}
 }else fallback()
};
