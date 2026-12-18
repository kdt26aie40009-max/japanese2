// A small, on-demand Three.js model, independent of the walking scene and its controls.
(() => {
  function create(T,own=x=>x){
    const dog=new T.Group(), feet=[];
    const ball=own(new T.SphereGeometry(1,28,18));
    const fur=0xed9542,cream=0xffefd1,brown=0x45261c,materials=new Map();
    function piece(shape,c,x,y,z,w,h,d){
      if(!materials.has(c))materials.set(c,own(new T.MeshStandardMaterial({color:c,roughness:.85})));
      const mesh=new T.Mesh(shape,materials.get(c));
      mesh.position.set(x,y,z);
      mesh.scale.set(w,h,d);
      dog.add(mesh);
      return mesh;
    }
    const oval=(...args)=>piece(ball,...args);
    const ears=own(new T.ConeGeometry(1,2,18));
    oval(fur,0,.18,0,1.37,1.21,1.1);
    oval(fur,0,-.88,0,.94,.63,.8);
    oval(cream,0,-1.04,.5,.78,.45,.36);
    oval(cream,0,-.29,.77,1.17,.55,.41);
    for(const s of [-1,1]){
      piece(ears,fur,.88*s,1.15,0,.51,.73,.46).rotation.z=-.39*s;
      piece(ears,0xe77a62,.92*s,1.23,.235,.3,.45,.24).rotation.z=-.39*s;
      oval(cream,.59*s,.62,.89,.18,.079,.075).rotation.z=s*.22;
      oval(brown,.55*s,.21,1.01,.116,.153,.082);
      oval(0xffffff,.55*s-.034,.266,1.085,.035,.035,.022);
      oval(0xffa08c,.83*s,-.13,1.04,.16,.07,.038);
      oval(cream,.19*s,-.245,1.12,.31,.19,.112);
      feet.push(oval(cream,.56*s,-1.35,.56,.36,.21,.35));
      oval(cream,.91*s,-.94,.4,.21,.29,.28).rotation.z=-s*.42;
      const curve=new T.QuadraticBezierCurve3(new T.Vector3(0,-.25,1.25),new T.Vector3(.13*s,-.43,1.255),new T.Vector3(.25*s,-.30,1.23));
      piece(own(new T.TubeGeometry(curve,12,.022,6,false)),brown,0,0,0,1,1,1);
    }
    oval(brown,0,-.17,1.22,.15,.095,.08);
    oval(0xf3807b,0,-.40,1.18,.111,.13,.05);
    oval(0x168f89,0,-.765,0,1.03,.24,.97);
    oval(0xffc343,0,-.93,.96,.166,.166,.16);
    const tail=piece(own(new T.TorusGeometry(.37,.178,12,34,5.4)),fur,1.13,-.68,-.65,1,1.08,1);
    tail.rotation.z=-1.9;
    oval(cream,.95,-.57,-.55,.23,.195,.2);
    return {dog,feet};
  }
  let dialog;
  function close(){ dialog?.close(); }
  async function open(say){
    if(dialog)return;
    const view=document.createElement('dialog');
    dialog=view;
    view.className='sk-3d';
    view.innerHTML='<strong></strong><div><img src="icons/shibbakoshi.svg" width="280" alt=""></div><p role="status">…</p><button type="button"></button>';
    const status=view.querySelector('p'), button=view.querySelector('button');
    view.querySelector('strong').textContent=IJC.Shiba.name+' · 3D';
    view.querySelector('img').alt=IJC.Shiba.name;
    button.textContent=say(18);
    button.onclick=close;
    document.body.append(view);
    view.showModal();
    let renderer;
    const assets=new Set();
    const own=obj=>{assets.add(obj);return obj;};
    view.onclose=()=>{
      renderer?.setAnimationLoop(null);
      assets.forEach(obj=>obj.dispose());
      renderer?.dispose();
      renderer?.forceContextLoss?.();
      view.remove();
      if(dialog===view) dialog=null;
    };
    try{
      const T=await IJC.Tourism3D.load();
      if(!view.open)return;
      const scene=new T.Scene(), camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
      camera.position.set(0,.45,8);
      camera.lookAt(0,0,0);
      renderer=new T.WebGLRenderer({alpha:true,antialias:true});
      renderer.setSize(512,512,false);
      const canvas=renderer.domElement;
      const {dog}=create(T,own);
      scene.add(dog);
      const lamp=new T.DirectionalLight(0xfff1da,2);
      lamp.position.set(3,5,6);
      scene.add(new T.HemisphereLight(0xfff7ed,0xffd5bf,2.3),lamp);
      let angle=-.18, last=null;
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      function draw(ms=0){
        dog.rotation.y=angle+(last===null && !reduced ? .11*Math.sin(ms/920):0);
        dog.position.y=-.1+(reduced?0:.027*Math.sin(ms/470));
        renderer.render(scene,camera);
      }
      canvas.tabIndex=0;
      canvas.setAttribute('aria-label',say(19));
      canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=e.clientX;};
      canvas.onpointermove=e=>{if(last!==null){angle+=(e.clientX-last)*.018;last=e.clientX;draw();}};
      canvas.onlostpointercapture=()=>{last=null;};
      canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.3:.3;draw();}};
      draw();
      view.querySelector('div').replaceChildren(canvas);
      if(!reduced)renderer.setAnimationLoop(draw);
      status.textContent=say(19);
    }catch(e){if(view.open)status.textContent=say(3);}
  }
  IJC.ShibaModel={open,close,create};
})();
