// PP-OCRv3 mobile detector and Japanese CTC recognizer, local WASM only.
'use strict';
const base=new URL('../../vendor/ocr/paddle/',self.location).href;
importScripts(base+'ort.min.js');
ort.env.wasm.wasmPaths=new URL('../../vendor/lens/',self.location).href;
ort.env.wasm.numThreads=1;
ort.env.wasm.simd=true;
const open=name=>ort.InferenceSession.create(base+name+'.onnx',{executionProviders:['wasm'],enableCpuMemArena:false});
let det,rec,keys;
async function infer(net,canvas,detect=false) {
  const {width:w,height:h}=canvas,n=w*h;
  const rgb=canvas.getContext('2d').getImageData(0,0,w,h).data;
  const data=new Float32Array(3*n);
  for(let c=0;c<3;c++) {
    const mean=detect?[.485,.456,.406][c]:.5;
    const scale=detect?[.229,.224,.225][c]:.5;
    for(let i=0;i<n;i++) data[c*n+i]=(rgb[4*i+2-c]/255-mean)/scale;
  }
  const result=await net.run({[net.inputNames[0]]:new ort.Tensor('float32',data,[1,3,h,w])});
  return result[net.outputNames[0]];
}
function context(w,h) {
  const ctx=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingQuality='high';
  return ctx;
}
// Flood-fill the DB probability map. Principal axes give each line its own angle.
function regions(map,w,h) {
  const queue=new Int32Array(w*h),out=[],neighbors=[-w,w,-1,1];
  for(let start=0;start<map.length;start++) {
    if(map[start]<.3) continue;
    let count=1,x=0,y=0,xx=0,yy=0,xy=0;
    queue[0]=start;
    map[start]=0;
    for(let i=0;i<count;i++) {
      const p=queue[i],u=p%w,v=Math.floor(p/w);
      x+=u;y+=v;xx+=u*u;yy+=v*v;xy+=u*v;
      for(let k=0;k<4;k++) {
        const q=p+neighbors[k];
        if(map[q]>.3 && Math.abs(q%w-u)<=1) {queue[count++]=q;map[q]=0;}
      }
    }
    if(count<14) continue;
    x/=count;y/=count;
    let angle=Math.atan2(2*(xy/count-x*y),xx/count-x*x-yy/count+y*y)/2;
    if(angle<-Math.PI/4) angle+=Math.PI;
    if(Math.abs(angle)<.035) angle=0;
    const cos=Math.cos(angle),sin=Math.sin(angle);
    let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
    for(let i=0;i<count;i++) {
      const dx=queue[i]%w-x,dy=Math.floor(queue[i]/w)-y;
      const u=dx*cos+dy*sin,v=dy*cos-dx*sin;
      l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
    }
    const thick=b-t+1,len=r-l+1;
    if(thick<2 || len<5 || count<.22*len*thick) continue;
    const pad=.68*len*thick/(len+thick);
    out.push({x:x+.5+(l+r)*cos/2-(t+b)*sin/2,y:y+.5+(l+r)*sin/2+(t+b)*cos/2,
      width:len+2*pad,height:thick+2*pad,angle,count});
  }
  return out.sort((a,b)=>b.count-a.count);
}
function crop(src,box,scale,stack=0) {
  const vertical=box.angle>Math.PI/4;
  const width=Math.min(960,Math.max(16,Math.round(box.width*48/box.height)));
  const ctx=context(width,48);
  ctx.fillStyle='white';ctx.fillRect(0,0,width,48);
  ctx.translate(width/2,24);
  ctx.scale(width/box.width,48/box.height);
  ctx.rotate(-box.angle);
  ctx.drawImage(src,-box.x,-box.y,src.width*scale,src.height*scale);
  if(!vertical || !stack) return ctx.canvas;
  // Upright characters in a vertical column need individual quarter turns.
  const line=context(width,48);
  const n=stack,step=width/n;
  for(let i=0;i<n;i++) {
    line.save();line.translate(i*step+step/2,24);line.rotate(Math.PI/2);
    line.drawImage(ctx.canvas,i*step,0,step,48,-24,-step/2,48,step);
    line.restore();
  }
  return line.canvas;
}
function padded(raw,ratio) {
  const width=Math.round(raw.width*ratio);
  const ctx=context(width+16,48);
  ctx.fillStyle='white';ctx.fillRect(0,0,width+16,48);
  ctx.drawImage(raw,8,5,width,38);
  return ctx.canvas;
}
function contrast(canvas) {
  const ctx=canvas.getContext('2d'),img=ctx.getImageData(0,0,canvas.width,canvas.height);
  const a=img.data,hist=new Uint32Array(256);
  let boundary=0,n=0;
  for(let i=0;i<a.length;i+=4) {
    const y=Math.round(.299*a[i]+.587*a[i+1]+.114*a[i+2]);
    a[i]=y;hist[y]++;
    if(i<canvas.width*8 || i>=a.length-canvas.width*8) {boundary+=y;n++;}
  }
  let lo=0,hi=255,m=a.length*.01;
  while(lo<254 && (m-=hist[lo])>0) lo++;
  m=a.length*.01;
  while(hi>lo+1 && (m-=hist[hi])>0) hi--;
  const inverse=boundary/n<(lo+hi)/2;
  for(let i=0;i<a.length;i+=4) {
    const val=255*(a[i]-lo)/(hi-lo);
    a[i]=a[i+1]=a[i+2]=inverse?255-val:val;
  }
  ctx.putImageData(img,0,0);
  return canvas;
}
async function recognize(line) {
  const {data,dims}=await infer(rec,line);
  const size=dims[2];
  if(size!==keys.length) throw Error('dictionary '+size+' vs '+keys.length);
  let last=-1,text='',score=0,n=0;
  for(let i=0;i<data.length;i+=size) {
    let best=0;
    for(let j=1;j<size;j++) if(data[i+j]>data[i+best]) best=j;
    if(best!==last && best!==0) {text+=keys[best];score+=data[i+best];n++;}
    last=best;
  }
  return {text:text.trim(),score:n?score/n:0};
}
async function read(src,mode,live) {
  if(!rec) {
    keys=['',...(await (await fetch(base+'japan.txt')).text()).replace(/\r?\n$/,'').split(/\r?\n/),' ',' '];
    rec=await open('rec');
  }
  const scale=Math.min((live?480:960)/Math.max(src.width,src.height),2);
  let boxes=[];
  if(mode==='auto') {
    det ||= await open('det');
    const w=960,h=960;
    const ctx=context(w,h);
    ctx.fillStyle='white';ctx.fillRect(0,0,w,h);
    ctx.drawImage(src,0,0,src.width*scale,src.height*scale);
    const result=await infer(det,ctx.canvas,true);
    boxes=regions(result.data,w,h).slice(0,live?4:28);
  }
  if(!boxes.length) {
    const v=mode==='vertical'||(mode==='auto' && src.height>src.width*2);
    boxes=[{x:src.width*scale/2,y:src.height*scale/2,angle:v?Math.PI/2:0,
      width:(v?src.height:src.width)*scale,height:(v?src.width:src.height)*scale}];
  }
  const lines=[];
  for(const box of boxes) {
    const v=box.angle>Math.PI/4;
    const raw=crop(src,box,scale,false);
    let best=await recognize(raw);
    const sparse=raw.width>70*(best.text.length+1);
    if(!live && (best.score<.85 || v || sparse || mode!=='auto')) {
      const quality=line=>line.score*Math.min(1,(line.text.length+1)/Math.max(2,raw.width/75));
      const retry=async input=>{
        const alt=await recognize(input);
        if(alt.text && quality(alt)>quality(best)) best=alt;
      };
      if(v) {
        const n=Math.max(1,Math.round(raw.width/48));
        for(const k of [n,n+1,n-1,n+2]) {
          if(k<=0 || best.score>.96) continue;
          await retry(padded(contrast(crop(src,box,scale,k)),.96));
        }
      } else {
        if(sparse && mode==='auto') {
          const expanded={...box,width:box.width+box.height*.35,height:box.height*1.58};
          await retry(crop(src,expanded,scale));
        }
        await retry(padded(contrast(raw),.78));
        if(best.score<.85) await retry(padded(raw,1.12));
      }
    }
    if(best.text && best.score>=.48) lines.push({...best,x:box.x/scale,y:box.y/scale,
      width:box.width/scale,height:box.height/scale,angle:box.angle,vertical:v});
  }
  lines.sort((a,b)=>a.vertical && b.vertical?b.x-a.x:
    Math.abs(a.y-b.y)<Math.min(a.height,b.height)*.45?a.x-b.x:a.y-b.y);
  return lines;
}
self.onmessage=async({data})=>{
  try {postMessage({lines:await read(data.image,data.mode,data.live)});}
  catch(error) {postMessage({error:error.message});}
  finally {data.image.close();}
};
