// Original scores. Each bar uses equal subdivisions, "-" sustains and "." rests.
// Degrees use a two-octave scale. K = koto, F = flute, S = shamisen, P = piano.
(()=>{
  'use strict';
  const scores=[
    ['morning',78,62,4,'K','F',[0,2,4,7,9],'03240143',
      '2-34 5--3 42.1 0--- 1354 6-53 24-1 3---',
      '5-67 85-4 32.3 1--. 4-56 35-2 10.2 0---'],
    ['sakura',98,65,3,'P','K',[0,2,5,7,9],'04312043',
      '54- 3-1 234 2-- 456 754 32- 1--',
      '3-56-7 8-7-5- 645-3- 2---.1 35-43- 2-1-3- 21-0-- 0-----'],
    ['festival',124,60,4,'S','F',[0,2,5,7,10],'00340431',
      '033.435- 3.133-1. 44.65433 1-0-.10. 35.55765 434.1-3. 001.3431 0-.00-..',
      '55.7678- 7-565.3. 4.445654 3--.1.3. 645.3134 5-34.313 1.031-1. 0---.33.'],
    ['kyoto',72,61,4,'F','K',[0,1,5,7,8],'04231043',
      '.3-4 5--- 641- 3--. 45-3 21-- .013 1---',
      '6--- 57-6 43-1 2--. .145 3-41 2--1 0---'],
    ['shrine',60,57,3,'F','K',[0,2,3,7,8],'03024310',
      '0-- .23 4-- 3-. 56- 4-- .32 1--',
      '.35 7-- 65- 3-- 42- .13 20- 0--'],
    ['snow',68,63,4,'P','F',[0,2,3,7,10],'02413041',
      '7-.5 4-32 3--- .015 6--4 52-1 3-2. 1---',
      '35-7 8--6 5-43 2--- 1.34 2-10 .21- 0---'],
    ['fuji',90,60,4,'F','P',[0,2,4,7,9],'02340134',
      '03-5 7--- 6-54 53-- 24-6 8--7 54.3 4---',
      '5678 9--7 85-6 7-5. 36-5 4-23 1-30 0---'],
    ['cafe',104,58,4,'P','S',[0,2,4,7,10],'01432031',
      '.2-3.54- 3--.12-. .4-56-5. 42--.1-. 3-.42-35 6--5.32- 10-.3-21 0---.1-.',
      '5-.67-85 .6-45--. 32.43-21 3---.53. .12-4-56 43-.2-3. 1--.02-1 0---.2-.'],
    ['journey',112,64,4,'K','S',[0,2,5,7,9],'03142034',
      '1.235-4- 3-1.01-3 4-56.54- 3---.03- 51-34-56 7-6.5-3- 2-13.421 3---.1-.',
      '356-7-8- 6.574-3- 5-243-1. 2---.34- 6-85.764 53.21-3- 4-32.101 0-------']
  ];
  const rate=22050, tau=Math.PI*2;
  function render(track) {
    const [id,bpm,root,meter,lead,answer,scale,bass,a,b]=track;
    const beat=60/bpm;
    const out=new Float32Array(Math.round(16*meter*beat*rate));
    let seed=bpm;
    const noise=()=>((seed=Math.imul(1664525,seed)+1013904223|0)/2147483648);
    const pitch=d=>root+scale[(d%5+5)%5]+12*Math.floor(d/5);
    // Cache repeated notes during rendering. Wrap releases and reflections over bar one.
    const samples=new Map();
    function note(kind,d,time,duration,level) {
      const key=[kind,d,duration].join('/');
      let wave=samples.get(key);
      if(!wave) {
        const drum=kind==='D',flute=kind==='F',soft=kind==='P',snap=kind==='S';
        const hz=drum?58+d*16:440*2**((pitch(d)-69)/12);
        const len=duration*beat;
        wave=new Float32Array(Math.ceil(rate*(drum ? 0.62 :len+(flute ? 0.18 :snap ? 0.25 :.75))));
        for(let i=0;i<wave.length;i++) {
          const t=i/rate,phase=tau*hz*t;
          const tail=Math.max(0,t-len);
          const fade=Math.min(1,(wave.length-i)/220);
          if(drum) wave[i]=fade*(Math.sin(phase+9*(1-Math.exp(-32*t)))*Math.exp(-8*t)+noise()*.32*Math.exp(-65*t));
          else if(flute) {
            const p=phase+.28*Math.sin(tau*5*t)*Math.min(1,t*3)-.65*Math.exp(-20*t);
            wave[i]=fade*Math.min(1,t/.09)*Math.exp(-18*tail)*(.8*Math.sin(p)+.16*Math.sin(2*p)+.035*noise());
          } else {
            const p=phase*(1+(snap ? 0.013 :.003)*Math.exp(-30*t));
            const env=fade*Math.min(1,t/(soft ? 0.012 :.003))*Math.exp(-(snap?5:soft?1.45:2.4)*t-7*tail);
            wave[i]=env*(Math.sin(p)+.33*Math.sin(p*2.001)+
              Math.exp(-5*t)*((snap ? 0.66 :.28)*Math.sin(p*3.005)+.15*Math.sin(p*5.02))+
              (snap ? 0.32 :soft ? 0.015 :.09)*noise()*Math.exp(-42*t));
          }
        }
        samples.set(key,wave);
      }
      const start=Math.round(time*beat*rate);
      for(let i=0;i<wave.length;i++)out[(start+i)%out.length]+=level*wave[i];
    }
    (a+' '+b).split(' ').forEach((bar,j)=>{
      const time=j*meter,step=meter/bar.length,base=Number(bass[j%8])-10;
      const voice=j%8<4?lead:answer;
      for(let i=0;i<bar.length;i++) {
        if(!/\d/.test(bar[i]))continue;
        let n=1;
        while(bar[i+n]==='-')n++;
        const at=time+i*step+(id==='cafe' && i%2 ? 0.12 :0);
        note(voice,+bar[i],at,n*step*.94,i===0 ? 0.92 :.78);
        if(j>=8 && i===0)note('K',bar[i]-5,at+.035,n*step,.35);
      }
      note('P',base,time,meter*.85,.57);
      const sparse=id==='shrine'||id==='kyoto'||id==='snow';
      for(let i=1;i<meter;i++) {
        if(!sparse||i===2)note(lead==='K'?'P':'K',base+[0,3,5,7][i],time+i,.85,.31);
      }
      if(['festival','journey','fuji'].includes(id)){
        note('D',0,time,1,.7);
        note('D',1,time+2,1,.5);
        if(id==='festival')for(const k of [1.5,2.75,3.5])note('D',3,time+k,1,.35);
      }
    });
    let peak=0;
    for(let i=0;i<out.length;i++)peak=Math.max(peak,Math.abs(out[i]));
    for(let i=0;i<out.length;i++)out[i]*=.83/peak;
    return out;
  }
  const tracks=scores.map(score=>({id:'bgm-'+score[0],type:'bgm',price:score===scores[0]?0:1000,render:()=>render(score)}));
  if(typeof document==='undefined'){
    self.onmessage=({data})=>{
      const samples=tracks.find(t=>t.id===data).render();
      self.postMessage(samples,[samples.buffer]);
    };
  }else IJC.music=tracks;
})();
