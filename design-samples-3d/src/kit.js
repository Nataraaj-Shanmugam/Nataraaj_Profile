// Small shared helpers around three.js: studio light, render loop, phone and low-power handling.
const Kit={
  reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,
  clamp:(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),
  lerp:(a,b,t)=>a+(b-a)*t,
  smooth(x,a=0,b=1){x=Kit.clamp((x-a)/(b-a));return x*x*(3-2*x)},
  // Frame-rate independent easing towards a target
  damp:(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),
  stage(canvas,{fov=30,near=.1,far=200,exposure=1,envI=.75,shadow=2048,tone=T.NeutralToneMapping}={}){
    let gl;try{gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})}
    catch(e){document.documentElement.classList.add('no3d');return null}
    gl.toneMapping=tone;gl.toneMappingExposure=exposure;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(fov,1,near,far);
    scene.environment=Kit.studio(gl);scene.environmentIntensity=envI;
    const s={gl,scene,camera,canvas,w:0,h:0,dpr:Math.min(devicePixelRatio||1,innerWidth<760?1.75:2),visible:false,time:0,onSize:null,tick:null,busy:()=>true,dirty:true};
    s.size=()=>{const w=canvas.parentElement.clientWidth,h=canvas.parentElement.clientHeight;if(!w||!h)return;
      if(w===s.w&&h===s.h&&s.dpr===s.d0)return;s.w=w;s.h=h;s.d0=s.dpr;gl.setPixelRatio(s.dpr);gl.setSize(w,h,false);camera.aspect=w/h;s.onSize&&s.onSize(w,h);camera.updateProjectionMatrix();s.dirty=true};
    s.io=new IntersectionObserver(e=>{s.visible=e[e.length-1].isIntersecting;if(s.visible)s.wake()},{rootMargin:'60px'});
    let raf=0,last=0,slow=0,n=0;
    const loop=now=>{raf=0;if(!s.visible||document.hidden){last=0;return}
      const real=last?(now-last)/1000:.016,dt=Math.min(real,.05);last=now;s.time+=dt;s.size();
      if(s.tick)s.tick(dt,s.time);gl.render(scene,camera);s.dirty=false;
      // If the device cannot keep up, lower resolution first, then freeze the shadow map.
      n++;if(n>20){slow=slow*.92+real*.08;if(slow>.030&&n>70){n=21;slow=.016;if(s.dpr>1)s.dpr=Math.max(1,s.dpr-.4);else gl.shadowMap.autoUpdate=false}}
      if(s.busy()||s.dirty)raf=requestAnimationFrame(loop);else last=0};
    s.wake=()=>{s.dirty=true;if(!raf)raf=requestAnimationFrame(loop)};
    s.start=()=>{s.size();s.io.observe(canvas);new ResizeObserver(()=>s.wake()).observe(canvas.parentElement);document.addEventListener('visibilitychange',s.wake);addEventListener('scroll',()=>s.visible&&s.wake(),{passive:true})};
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('no3d')});
    return s},
  // Soft daylight studio used for reflections: pale blue room, one large softbox, two strips.
  studio(gl){const p=new T.PMREMGenerator(gl),s=new T.Scene(),box=(w,h,d,x,y,z,c,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};
    box(20,20,20,0,0,0,'#bfe2fa',.85);box(9,.2,9,0,9.4,0,'#ffffff',5);box(.2,7,5,-9.6,2,2,'#ffffff',2.6);box(.2,5,9,9.6,0,-1,'#9fd4f8',1.6);box(20,.2,20,0,-9.6,0,'#8ccaf2',.8);
    const t=p.fromScene(s,.03).texture;p.dispose();return t},
  sun(scene,{x=6,y=12,z=8,i=2.4,color='#fffaf0',size=12,map=2048,radius=5,far=60}={}){const l=new T.DirectionalLight(color,i);l.position.set(x,y,z);l.castShadow=true;const c=l.shadow.camera;c.left=c.bottom=-size;c.right=c.top=size;c.far=far;l.shadow.mapSize.set(map,map);l.shadow.bias=-.0004;l.shadow.normalBias=.03;l.shadow.radius=radius;scene.add(l,l.target);return l},
  mat:(color,o={})=>new T.MeshPhysicalMaterial({color,roughness:.42,metalness:0,clearcoat:.35,clearcoatRoughness:.35,...o}),
  box:(w,h,d,r,mat,seg=4)=>{const m=new T.Mesh(new T.RoundedBoxGeometry(w,h,d,seg,Math.min(r,w/2-.001,h/2-.001,d/2-.001)),mat);m.castShadow=m.receiveShadow=true;return m},
  cyl:(r1,r2,h,mat,seg=48)=>{const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),mat);m.castShadow=m.receiveShadow=true;return m},
  // Sloped console body: rounded side profile, extruded along x. Returns the mesh; mesh.slope is a group lying on the sloped face.
  wedge(w,hf,hb,d,r,mat,bev=.09){const P=[[d/2,0],[d/2,hf],[-d/2,hb],[-d/2,0]].map(p=>new T.Vector2(...p)),sh=new T.Shape(),n=4;
    P.forEach((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],k=i%3===0?r*.4:r,u=p.clone().add(a.clone().sub(p).setLength(k)),v=p.clone().add(b.clone().sub(p).setLength(k));i?sh.lineTo(u.x,u.y):sh.moveTo(u.x,u.y);sh.quadraticCurveTo(p.x,p.y,v.x,v.y)});sh.closePath();
    let g=new T.ExtrudeGeometry(sh,{depth:w-2*bev,bevelEnabled:true,bevelSize:bev,bevelOffset:-bev,bevelThickness:bev,bevelSegments:7,curveSegments:14});
    g.translate(0,0,-(w-2*bev)/2);g.rotateY(-Math.PI/2);g=T.toCreasedNormals(g,.6);const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;
    m.slope=new T.Group();m.slope.position.set(0,(hf+hb)/2,0);m.slope.rotation.x=Math.atan2(hb-hf,d);m.add(m.slope);return m},
  // Canvas texture that redraws once web fonts are ready
  tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.redraw=(...a)=>{x.clearRect(0,0,w,h);draw(x,w,h,...a);t.needsUpdate=true};t.redraw();document.fonts&&document.fonts.ready.then(()=>t.redraw());return t},
  // Phones: step panels rest at the bottom of the screen and fade as they leave, so the scene above stays clear
  panels(steps,sel){const H=innerHeight,on=innerWidth<760;steps.forEach(e=>{const p=e.querySelector(sel);if(!on){if(p.style.top)p.style.cssText='';return}const q=p.offsetHeight,b=e.getBoundingClientRect().bottom;p.style.top=H-q-16+'px';p.style.opacity=Kit.clamp((b-(H-q))/(q*.75)+.2)})},
  // Scroll progress of an element through the viewport, 0 when its top hits the top, 1 when its bottom hits the bottom
  prog(el){const r=el.getBoundingClientRect(),t=r.height-innerHeight;return t>0?Kit.clamp(-r.top/t):0},
};
