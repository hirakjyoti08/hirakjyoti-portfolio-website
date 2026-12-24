import * as T from 'three';
import { createScanner } from './scan';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Reuse geometry and finishes within a scene. The model owns its resources.
function studio(root, tint) {
  const motion = [];
  const materials = new Map(), geometries = new Map();
  // Positions are in model space so hotspots follow both the object and camera.
  const pins = {
    1: [[-2,1.1,0],[1.7,.6,1]],
    2: [[-1,.9,.85],[1.02,-.22,.35]],
    3: [[-.8,1.9,.8],[1.69,-.27,.8]],
    4: [[-1.66,.54,-.55],[1.1,.55,.55]],
    5: [[-1.92,.3,-1.92],[.54,-.3,.6]],
    6: [[-2,.92,.55],[1.97,-1,.93]],
    7: [[-2.61,2.64,-2.17],[1.98,1.15,-1.88]],
  };
  const white = '#edf5ff', ink = '#101a31', metal = '#8296b2', blue = '#254ac5';
  function mesh(key, make, finish, x, y, z, parent = root) {
    if (!geometries.has(key)) geometries.set(key, make());
    if (!materials.has(finish)) materials.set(finish, finish.isMaterial ? finish :
      new T.MeshPhongMaterial({ color: finish, specular: 0x7788aa, shininess: 55 }));
    const part = new T.Mesh(geometries.get(key), materials.get(finish));
    part.position.set(x,y,z);
    parent.add(part);
    return part;
  }
  function block(w,h,d,r,c,x,y,z,parent) {
    return mesh([w,h,d,r].join(), () => new RoundedBoxGeometry(w,h,d,2,r), c,x,y,z,parent);
  }
  function drum(r,h,c,x,y,z) {
    return mesh('disc'+[r,h].join(), () => new T.CylinderGeometry(r,r,h,64), c,x,y,z);
  }
  function orb(r,c,x,y,z) {
    return mesh('orb'+r, () => new T.SphereGeometry(r,28,18), c,x,y,z);
  }
  function link(a,b,r,c) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b);
    const center = start.clone().lerp(end,.5), delta = end.sub(start);
    const edge = drum(r,delta.length(),c,center.x,center.y,center.z);
    edge.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
  }
  function panel(w,h,draw,x,y,z,parent) {
    const tile = document.createElement('canvas');
    tile.width = 1024;
    tile.height = Math.round(1024*h/w);
    const ctx = tile.getContext('2d');
    draw(ctx, tile.height);
    const texture = new T.CanvasTexture(tile);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    const surface = new T.MeshBasicMaterial({ map: texture });
    return mesh('plane'+[w,h].join(), () => new T.PlaneGeometry(w,h), surface,x,y,z,parent);
  }
  function terminal(ctx) {
    ctx.fillStyle = '#0a1320';
    ctx.fillRect(0,0,1024,680);
    ctx.fillStyle = '#1b2939';
    ctx.fillRect(0,0,1024,58);
    ['#ff746c','#ffcc54','#58dcac'].forEach((c,i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(34+i*30,29,9,0,Math.PI*2); ctx.fill();
    });
    ctx.font = 'bold 25px monospace';
    ctx.fillStyle = '#bed2e6';
    ctx.fillText('sentinel  /  session 01',340,38);
    ctx.font = 'bold 48px monospace';
    ctx.fillStyle = white;
    ctx.fillText('>_ Sentinel',50,149);
    ctx.font = '30px monospace';
    ctx.fillStyle = tint;
    ctx.fillText('✓ Reading system metrics',50,224);
    ctx.fillText('✓ Analyzing processes',50,276);
    ctx.fillStyle = '#142334'; ctx.fillRect(48,327,928,260);
    ctx.fillStyle = white;
    ctx.fillText('CPU usage',80,387);
    ctx.fillStyle = tint; ctx.fillText('72%',884,387);
    ctx.lineWidth = 5;
    ctx.strokeStyle = tint;
    ctx.beginPath();
    for (let i=0; i<=120; i++) {
      const y = 522-65*i/120 + 18*Math.sin(i*.25) + 10*Math.sin(i*1.3) + 8*Math.cos(i*.85);
      ctx.lineTo(80+i*7.2,y);
    }
    ctx.stroke();
    ctx.lineTo(944,565); ctx.lineTo(80,565);
    const gradient = ctx.createLinearGradient(0,430,0,565);
    gradient.addColorStop(0,'#1bdeab88'); gradient.addColorStop(1,'#1bdeab00');
    ctx.fillStyle = gradient; ctx.fill();
  }
  function laptop() {
    block(5.9,.16,3.8,.08,metal,0,0,0);
    block(5.86,.055,3.75,.028,'#b7c7d8',0,.081,0);
    block(5.29,.04,1.95,.02,ink,0,.11,-.55);
    for (let row=0;row<5;row++) {
      for (let k=0;k<14;k++) {
        if (row===4 && k>=5 && k<10) continue;
        const space = row===4 && k===4;
        block(space ? 2.2 : .334,.056,.315,.027,'#1a2639',space ? 0 : (k-6.5)*.373,.147,-1.28+row*.37);
      }
    }
    block(2.16,.019,1.17,.009,'#637892',0,.11,1.117);
    block(2.13,.019,1.14,.009,'#b3c3d7',0,.116,1.117);
    block(.98,.048,.06,.021,'#526077',0,.045,1.891);
    for (let i=0;i<3;i++) block(.02,.07,.21,.009,ink,2.95,0,-1.12+i*.4);
    const lid = new T.Group();
    root.add(lid);
    lid.position.set(0,.08,-1.77);
    lid.rotation.x = -.19;
    block(5.9,3.86,.13,.065,metal,0,1.93,0,lid);
    block(5.86,3.82,.084,.04,'#070c19',0,1.93,.047,lid);
    panel(5.64,3.49,terminal,0,1.958,.092,lid);
    motion.push((progress, opening) => {
      lid.rotation.x = -.19 + opening*.92 + progress*.2;
    });
    root.rotation.set(.28,-.48,-.04);
  }
  function databases() {
    for (const sign of [-1,1]) {
      const x = sign*2, y = sign*.46;
      for (let i=-1;i<2;i++) {
        const Y = y+i*.86;
        drum(1.13,.76,sign<0 ? blue : '#02847d',x,Y,0);
        drum(1.14,.084,white,x,Y+.35,0);
        drum(1.08,.027,sign<0 ? tint : '#60efcb',x,Y+.4,0);
        drum(1.127,.052,ink,x,Y-.305,0);
        for (let j=0;j<3;j++) orb(.056,white,x-.36+j*.18,Y,1.115);
      }
    }
    for (const z of [-.48,0,.48]) {
      link([-1.1,-.42,z],[1.1,.42,z],.024,'#6287ef');
      for (let j=-1;j<2;j++) {
        const x = j*.58+z*.37;
        const packet = block(.24,.24,.24,.045,j===0 ? white : blue,x,x*.38,z);
        motion.push(progress => {
          const offset = (x+1.2+progress*5)%2.4 - 1.2;
          packet.position.set(offset,offset*.38,z);
          packet.rotation.y = .6 + progress*5;
        });
      }
    }
    root.rotation.set(.36,-.22,-.03);
  }
  function papers() {
    const core = [0,0,0];
    for (let i=0;i<16;i++) {
      const a = i*2.4, r = 1.8+(i%4)*.42;
      const end = [Math.cos(a)*r,Math.sin(a)*r*.8,Math.sin(3*a)*1.4];
      link(core,end,.014,'#9084e1');
      orb(.08+i%3*.05,i%2 ? '#7143ef' : tint,...end);
    }
    for (let i=0;i<3;i++) {
      const sheet = new T.Group();
      root.add(sheet);
      sheet.position.set(.35-i*.27,.42-i*.29,i*.36);
      motion.push(progress => {
        sheet.rotation.z = .18*i-.28 + (i-1)*progress*.64;
        sheet.position.x = .35-i*.27 + (1-i)*progress*.8;
      });
      block(2.12,2.63,.12,.058,[blue,'#8350ed',white][i],0,0,0,sheet);
      if (i<2) continue;
      block(1.52,.53,.04,.018,'#6232c3',0,.74,.075,sheet);
      for (let j=0;j<6;j++) {
        block(j%3===2 ? .85 : 1.48,.065,.035,.016,j===0 ? blue : metal,j%3===2 ? -.315 : 0,.18-j*.204,.08,sheet);
      }
    }
    root.rotation.set(.15,-.4,.07);
  }
  function servers() {
    for (const i of [-1,0,1]) {
      const x = i*2.08, y = i===0 ? 1.17 : -.65;
      for (let j=0;j<3;j++) {
        const Y = y+j*.51;
        block(1.84,.45,1.62,.095,ink,x,Y,0);
        block(1.76,.35,.07,.035,'#344760',x,Y,.806);
        for (let n=0;n<3;n++) orb(.052,n===1 ? white : tint,x+.32+n*.16,Y,.86);
        for (let n=0;n<5;n++) block(.055,.18,.03,.012,ink,x-.66+n*.14,Y,.849);
        block(1.57,.03,1.34,.014,j===2 ? tint : metal,x,Y+.23,0);
      }
      link([x,y,0],[x,-1.57,0],.057,blue);
    }
    link([-2.08,-1.57,0],[2.08,-1.57,0],.057,blue);
    for (const sign of [-1,1]) {
      const packet = orb(.16,tint,0,0,0);
      motion.push(progress => {
        const t = (progress * 2.5 + (sign>0 ? .42 : 0)) % 1;
        packet.position.set(sign*2.08*T.MathUtils.clamp((t-.42)/.4,0,1),
          -1.57 + Math.max(0,.42-t)*6.4 + Math.max(0,t-.82)*5,0);
      });
    }
    for (const x of [-2.08,0,2.08]) orb(.12,white,x,-1.57,0);
    root.rotation.set(.38,-.34,0);
  }
  function snake() {
    block(5.22,.33,5.22,.16,ink,0,-.18,0);
    for (let i=-4;i<=4;i++) for (let j=-4;j<=4;j++) {
      block(.533,.06,.533,.025,'#20385c',i*.555,.012,j*.555);
    }
    const body = [[-3,3],[-3,2],[-3,1],[-3,0],[-3,-1],[-2,-1],[-1,-1],[-1,0],[-1,1],[0,1],[1,1],[2,1],[2,0],[2,-1],[2,-2]];
    body.forEach(([x,z],i) => block(.543,.51,.543,.085,i<7 ? '#2564f8' : tint,x*.555,.32,z*.555));
    for (const x of [.99,1.23]) orb(.064,ink,x,.579,-1.19);
    orb(.29,'#ff5133',-.555,.35,-1.665);
    root.rotation.set(.82,-.49,.08);
  }
  function federation() {
    const center = [0,.54,0];
    orb(.87,blue,...center);
    for (let i=0;i<8;i++) {
      const angle = Math.PI*i/4;
      const point = [2.72*Math.cos(angle),.42*Math.cos(angle*3),2.72*Math.sin(angle)];
      link(center,point,.035,'#5962ed');
      orb(.386,i%2 ? tint : '#4a4bda',...point);
      const update = orb(.096,white,0,0,0);
      const source = new T.Vector3(...point), destination = new T.Vector3(...center);
      motion.push(progress => {
        const t = (.46+progress*2.8)%1;
        update.position.lerpVectors(source,destination,i%2 ? t : 1-t);
      });
    }
    for (const a of [0,1]) {
      const ring = mesh('ring',() => new T.TorusGeometry(1.12,.029,10,80),white,...center);
      ring.rotation.set(.23,a ? .8 : -.8,.27);
    }
    root.rotation.set(.64,-.24,-.1);
  }
  function devices() {
    for (const phone of [false,true]) {
      const device = new T.Group();
      root.add(device);
      device.position.set(phone ? 1.92 : -.55,phone ? -.2 : .15,phone ? .82 : 0);
      device.rotation.set(-.05,phone ? -.52 : .35,phone ? -.115 : .05);
      const w = phone ? 1.74 : 4.95, h = phone ? 3.48 : 3.45;
      if (phone) motion.push(progress => {
        device.position.z = .82 + progress*1.2;
        device.position.y = -.2 + progress*.86;
      });
      block(w,h,.22,.105,ink,0,0,0,device);
      panel(w-.17,h-.17,(ctx,height) => {
        const gradient = ctx.createLinearGradient(0,0,1024,height);
        gradient.addColorStop(0,'#ffbb75'); gradient.addColorStop(1,'#f04518');
        ctx.fillStyle = gradient; ctx.fillRect(0,0,1024,height);
        ctx.fillStyle = ink; ctx.font = '900 156px sans-serif';
        ctx.fillText('TECH',52,198); ctx.fillText('CRACY',52,338);
        ctx.font = 'bold 85px monospace'; ctx.fillText('2023',62,456);
        ctx.lineWidth = 13;
        for (let i=0;i<11;i++) {
          ctx.beginPath(); ctx.strokeStyle=white;
          ctx.ellipse(967,413,110,331,i*.2,0,Math.PI*2); ctx.stroke();
        }
        if (phone) ['Events','Schedule','Register'].forEach((item,i) => {
          ctx.fillStyle=ink; ctx.fillRect(48,955+i*342,928,284);
          ctx.fillStyle=white; ctx.fillText(item,100,1130+i*342);
        });
      },0,0,.114,device);
    }
    root.rotation.set(.08,-.06,.045);
  }
  return {
    pins, motion,
    build: { 1: databases, 2: papers, 3: servers, 4: snake, 5: federation, 6: devices, 7: laptop },
    dispose() {
      geometries.forEach(g => g.dispose());
      materials.forEach(m => { m.map?.dispose(); m.dispose(); });
    },
  };
}

export function mountModel(canvas, pane, id, tint, slider) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(20,1.25,.1,60);
  camera.position.z = 18;
  const pivot = new T.Group(), model = new T.Group();
  scene.add(pivot);
  pivot.add(model);
  const asset = studio(model, tint);
  asset.build[id]();
  const bounds = new T.Box3().setFromObject(model, true);
  const size = bounds.getSize(new T.Vector3());
  bounds.getCenter(model.position).negate();
  const scale = Math.min(6.35/size.x,4.65/size.y);
  const scanner = createScanner(model, id);
  const sky = new T.HemisphereLight(0xffffff,0x8796bd,1.8);
  const key = new T.DirectionalLight(0xfffaff,2.15);
  key.position.set(-4,6,4);
  const rim = new T.DirectionalLight(0xb6dcff,2.6);
  rim.position.set(4,2,-4);
  scene.add(sky,key,rim);

  const leaders = Array.from(canvas.parentElement.querySelectorAll('.model-leaders g'), (g,i) => ({
    label: canvas.parentElement.querySelector('.pin-'+i),
    line: g.firstElementChild, dot: g.lastElementChild, origin: new T.Vector3(...asset.pins[id][i]),
  }));
  const point = new T.Vector3();
  let width, height;
  function projectPins() {
    for (const {origin,line,dot} of leaders) {
      point.copy(origin).applyMatrix4(model.matrixWorld).project(camera);
      const x = (1 + point.x)*width/2, y = (1 - point.y)*height/2;
      line.setAttribute('x2', x);
      line.setAttribute('y2', y);
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
    }
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mouseX = 0, mouseY = 0, frame = 0;
  let scroll = 0;
  const started = performance.now();
  function render() {
    frame = 0;
    const x = reduced.matches ? 0 : mouseY*.15 - scroll*.2;
    const y = reduced.matches ? 0 : mouseX*.36 + scroll*.74;
    const intro = reduced.matches ? 0 : Math.max(0,1-(performance.now()-started)/750)**3;
    // Scrub data transfers and moving parts with the same scroll as the camera.
    asset.motion.forEach(update => update(scroll, intro));
    pivot.rotation.x += (x - pivot.rotation.x)*.14;
    pivot.rotation.y += (y - pivot.rotation.y)*.14;
    pivot.scale.setScalar(scale * (1 - intro*.17 + scroll*.09));
    scanner.render(renderer,scene,camera,width,height,slider.valueAsNumber);
    projectPins();
    if (intro > 0 || Math.abs(pivot.rotation.y-y)+Math.abs(pivot.rotation.x-x) > .001) request();
  }
  function request() { if (!frame) frame = requestAnimationFrame(render); }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    width = w;
    height = h;
    for (const {label,line} of leaders) {
      line.setAttribute('x1', label.offsetLeft + label.offsetWidth/2);
      line.setAttribute('y1', label.offsetTop + label.offsetHeight/2);
    }
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.5),2));
    renderer.setSize(w,h,false);
    request();
  }
  function move(event) {
    if (reduced.matches) return;
    if (event.pointerType === 'touch' && !event.buttons) return;
    const bounds = canvas.getBoundingClientRect();
    mouseX = (event.clientX - bounds.left)/bounds.width*2 - 1;
    mouseY = (event.clientY - bounds.top)/bounds.height*2 - 1;
    request();
  }
  function leave() { mouseX = mouseY = 0; request(); }
  function onScroll() {
    const progress = reduced.matches ? 0 : Math.min(1, pane.scrollTop / pane.clientHeight);
    if (progress !== scroll) { scroll = progress; request(); }
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  leaders.forEach(({label}) => resizeObserver.observe(label));
  slider.addEventListener('input',request);
  canvas.addEventListener('pointermove',move);
  canvas.addEventListener('pointerleave',leave);
  pane.addEventListener('scroll',onScroll);
  reduced.addEventListener('change', onScroll);
  resize();
  onScroll();
  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    reduced.removeEventListener('change', onScroll);
    pane.removeEventListener('scroll',onScroll);
    canvas.removeEventListener('pointermove',move);
    canvas.removeEventListener('pointerleave',leave);
    slider.removeEventListener('input',request);
    scanner.dispose();
    asset.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
