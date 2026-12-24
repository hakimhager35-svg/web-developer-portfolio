import * as THREE from "three";

// A layered architectural H, assembled from extruded metal and inset glass.
export function createHeroScene(container) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  const canvas = document.createElement("canvas");
  canvas.className = "hero-canvas";
  canvas.setAttribute("aria-hidden", "true");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:"low-power"});
  } catch { return () => {}; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 60);
  camera.position.set(0, 0.35, 8.6);
  camera.lookAt(0, 0, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, fine.matches ? 1.65 : 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  scene.add(new THREE.AmbientLight(0x9ebeff, 1.5));
  const key = new THREE.DirectionalLight(0xd9e8ff, 3.7);
  key.position.set(-3, 5, 4); scene.add(key);
  const rim = new THREE.PointLight(0x4c8dff, 38, 16);
  rim.position.set(3, 1, -2); scene.add(rim);
  const fill = new THREE.PointLight(0x8cb8ff, 12, 12);
  fill.position.set(-3, -1, 3); scene.add(fill);

  const form = new THREE.Group();
  scene.add(form);
  const metal = new THREE.MeshStandardMaterial({color:0x284568, metalness:.78, roughness:.24});
  const glass = new THREE.MeshPhysicalMaterial({color:0x4c8dff, metalness:.28, roughness:.16, transparent:true, opacity:.72, clearcoat:1, clearcoatRoughness:.12});
  const dark = new THREE.MeshStandardMaterial({color:0x142139, metalness:.72, roughness:.3});
  const edge = new THREE.LineBasicMaterial({color:0x91b8ff, transparent:true, opacity:.62});
  const fineEdge = new THREE.LineBasicMaterial({color:0x6599ee, transparent:true, opacity:.34});
  const shape = new THREE.Shape();
  const points = [[-1.12,-1.38],[-1.12,1.38],[-.58,1.38],[-.58,.29],[.58,.29],[.58,1.38],[1.12,1.38],[1.12,-1.38],[.58,-1.38],[.58,-.29],[-.58,-.29],[-.58,-1.38]];
  points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y)); shape.closePath();
  const bodyGeometry = new THREE.ExtrudeGeometry(shape,{depth:1.08,bevelEnabled:true,bevelThickness:.055,bevelSize:.055,bevelSegments:3,steps:1});
  bodyGeometry.translate(0,0,-.58);
  const body = new THREE.Mesh(bodyGeometry,metal); form.add(body);
  body.add(new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeometry, 28),edge));
  function box(w,h,d,x,y,z,material,outline=false) {
    const geo = new THREE.BoxGeometry(w,h,d);
    const mesh = new THREE.Mesh(geo,material);
    mesh.position.set(x,y,z); form.add(mesh);
    if(outline) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),fineEdge));
    return mesh;
  }
  // Inset faces and architectural fins give the form a visible layered section.
  [-.85,.85].forEach(x=>{
    box(.38,2.57,.035,x,0,.56,glass,true);
    for(let i=0;i<9;i++) box(.018,2.61,.91,x-.22+i*.055,0,-.04,dark);
  });
  box(1.13,.39,.035,0,0,.56,glass,true);
  const back = new THREE.Mesh(bodyGeometry.clone(),dark);
  back.scale.set(1.045,1.035,.055); back.position.z=-.67; form.add(back);
  const base = box(3.15,.11,1.85,0,-1.57,-.02,dark,true);
  box(2.83,.035,1.58,0,-1.49,-.02,metal,true);
  const base2 = box(3.3,.045,1.98,0,-1.66,-.02,metal,true);
  form.rotation.set(.10,-.43,-.045);
  const controls = [...container.querySelectorAll("[data-scene]")];
  let paused = motion.matches, visible = true, lost = false, frame = 0, last = 0, time = 0;
  let targetX=.10, targetY=-.43, pointerX=0, pointerY=0, drag=null;
  const pauseButton=container.querySelector('[data-scene="pause"]');
  function updatePause() {
    pauseButton.setAttribute("aria-pressed",String(paused));
    pauseButton.textContent=paused?"▶":"Ⅱ";
    pauseButton.setAttribute("aria-label",document.documentElement.lang==="ar"?(paused?"تشغيل الحركة":"إيقاف الحركة"):(paused?"Resume rotation":"Pause rotation"));
  }
  function resize() {
    const {width,height}=container.getBoundingClientRect();
    if(!width||!height)return;
    camera.aspect=width/height; camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
  }
  function render(now) {
    frame=0;
    if(lost||!visible||document.hidden)return;
    const dt=last?Math.min((now-last)/1000,.05):0; last=now; time+=dt;
    const auto=paused?0:Math.sin(time*.55)*.045;
    form.rotation.x += (targetX+pointerY-form.rotation.x)*Math.min(1,.12+dt*3);
    form.rotation.y += (targetY+pointerX+auto-form.rotation.y)*Math.min(1,.12+dt*3);
    renderer.render(scene,camera);
    container.classList.add("webgl-ready");
    if(!paused || Math.abs(form.rotation.x-targetX-pointerY)>.001 || Math.abs(form.rotation.y-targetY-pointerX)>.001) {
      frame=requestAnimationFrame(render);
    } else last=0;
  }
  function wake(){ if(!frame&&!lost&&visible&&!document.hidden)frame=requestAnimationFrame(render); }
  function stop(){ if(frame)cancelAnimationFrame(frame); frame=0; last=0; }
  function move(e) {
    const rect=container.getBoundingClientRect();
    if(drag) {
      targetY+= (e.clientX-drag.x)*.006;
      targetX=THREE.MathUtils.clamp(targetX+(e.clientY-drag.y)*.004,-.4,.4);
      drag={x:e.clientX,y:e.clientY}; pointerX=pointerY=0;
    } else if(fine.matches&&!motion.matches) {
      pointerX=((e.clientX-rect.left)/rect.width-.5)*.18;
      pointerY=((e.clientY-rect.top)/rect.height-.5)*.12;
    }
    wake();
  }
  function down(e){if(e.button!==0)return;drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);}
  function up(){drag=null;}
  function leave(){pointerX=pointerY=0;wake();}
  function click(e){
    const action=e.currentTarget.dataset.scene;
    if(action==="pause"){paused=!paused;updatePause();}
    else targetY+=action==="left"?-.3:.3;
    wake();
  }
  function preference(){paused=motion.matches;updatePause();wake();}
  function visibility(){if(document.hidden)stop();else wake();}
  function contextLost(e){e.preventDefault();lost=true;stop();container.classList.remove("webgl-ready");}
  function contextRestored(){lost=false;resize();wake();}
  canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerdown",down);
  canvas.addEventListener("pointerup",up);
  canvas.addEventListener("pointercancel",up);
  canvas.addEventListener("pointerleave",leave);
  canvas.addEventListener("webglcontextlost",contextLost);
  canvas.addEventListener("webglcontextrestored",contextRestored);
  controls.forEach(b=>b.addEventListener("click",click));
  motion.addEventListener("change",preference);
  document.addEventListener("visibilitychange",visibility);
  document.addEventListener("portfolio:languagechange",updatePause);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake();else stop();});
  const sizeObserver=new ResizeObserver(()=>{resize();wake();});
  container.append(canvas); observer.observe(container); sizeObserver.observe(container);
  resize(); updatePause(); wake();
  return ()=>{
    stop(); observer.disconnect(); sizeObserver.disconnect();
    controls.forEach(b=>b.removeEventListener("click",click));
    motion.removeEventListener("change",preference);
    document.removeEventListener("visibilitychange",visibility);
    document.removeEventListener("portfolio:languagechange",updatePause);
    scene.traverse(o=>{if(o.geometry)o.geometry.dispose();});
    [metal,glass,dark,edge,fineEdge].forEach(m=>m.dispose());
    renderer.dispose(); canvas.remove(); container.classList.remove("webgl-ready");
  };
}
