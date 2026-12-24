import * as T from 'three';

// Draw the exposed surfaces in model space. The two views share a camera, so
// moving the divider never changes the perspective of the scanned parts.
function blueprint(kind) {
  const sheet = document.createElement('canvas');
  sheet.width = 1024;
  sheet.height = 640;
  const ctx = sheet.getContext('2d');
  const bg = ctx.createLinearGradient(0,0,1024,640);
  bg.addColorStop(0,'#154cef');
  bg.addColorStop(1,'#001b91');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,1024,640);
  ctx.strokeStyle = '#81c0ff';
  ctx.fillStyle = '#1039ca';
  ctx.lineWidth = 3;
  function rectangle(x,y,w,h,r=8) {
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill(); ctx.stroke();
  }
  function path(...points) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    ctx.stroke();
  }
  for (let i=0; i<1024; i+=24) {
    ctx.fillStyle = '#b3d9ff72';
    for (let j=0;j<640;j+=24) ctx.fillRect(i,j,2,2);
  }
  ctx.fillStyle = '#0025aa';
  if (kind==='layout') {
    rectangle(30,28,964,76);
    rectangle(30,135,304,470);
    rectangle(366,135,628,216);
    for (let i=0;i<3;i++) rectangle(366+i*214,380,192,225);
    for (let i=0;i<7;i++) rectangle(62,173+i*58,236,22);
    path([396,302],[530,208],[627,254],[844,175],[960,267]);
  } else if (kind==='storage') {
    for (let i=0; i<6; i++) {
      for (let j=0; j<4; j++) {
        rectangle(47+i*154,52+j*139,123,108,6);
        for (let k=0;k<6;k++) path([60+i*154,70+j*139+k*14],[154+i*154,70+j*139+k*14]);
      }
    }
  } else if (kind==='vectors') {
    for (let i=0;i<14;i++) {
      const x = 108+i*62;
      for (let j=0;j<6;j++) {
        ctx.fillStyle = 'rgba(105,208,255,' + (.12+.8*Math.abs(Math.sin(i*7+j*1.2))) + ')';
        rectangle(x,150+j*62,48,48,4);
      }
    }
    ctx.fillStyle='#c0eaff';ctx.font='bold 50px monospace';
    ctx.fillText('VECTOR   /   768',110,103);
  } else {
    // A processor, traces, banks of memory and a cooling fan.
    ctx.lineWidth=2;
    for (const x of [288,723]) {
      for (let i=0;i<15;i++) {
        const k = (i-7)*12;
        for (const side of [-1,1]) {
          const edge = 320+side*124;
          const bend = edge+side*(30+Math.abs(k)*.9);
          path([x+k,edge],[x+k,bend],[x+k*1.76,bend+side*Math.abs(k)*.76],[x+k*1.76,side>0?610:30]);
          path([x+side*120,320+k],[x+side*154,320+k],[x+side*182,348+k],[x+side*201,348+k]);
        }
      }
      ctx.lineWidth=4;
      rectangle(x-123,197,246,246,18);
      if (x===723) {
        ctx.shadowColor='#84e6ff';ctx.shadowBlur=18;
        ctx.strokeStyle='#d1f5ff';
        rectangle(x-91,229,182,182,14);
        ctx.fillStyle='#dbf8ff';
        ctx.font='bold 52px monospace';
        ctx.fillText('CPU',x-46,338);
        ctx.shadowBlur=0;
      } else {
        for (let i=0;i<24;i++) {
          ctx.save();ctx.translate(x,320);ctx.rotate(i*Math.PI/12);
          ctx.beginPath();ctx.arc(0,0,106,0,Math.PI*2);ctx.moveTo(0,28);
          ctx.quadraticCurveTo(40,57,14,104);ctx.stroke();ctx.restore();
        }
      }
      ctx.lineWidth=2;
    }
    ctx.fillStyle='#0025aa';
    for (let i=0;i<6;i++) {
      rectangle(440,50+i*92,147,68);
      for (let j=0;j<7;j++) rectangle(452+j*18,64+i*92,10,40,2);
    }
    for (let i=0;i<10;i++) rectangle(906,44+55*i,64,39);
  }
  const texture = new T.CanvasTexture(sheet);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createScanner(model,id) {
  const surface = new T.MeshPhongMaterial({color:0x0636cc,specular:0x52cfff,emissive:0x001a86,shininess:36});
  const outline = new T.LineBasicMaterial({color:0x8edaff,transparent:true,opacity:.88});
  const types = { 1:'storage', 2:'vectors', 3:'chip', 6:'layout', 7:'chip' };
  const circuit = types[id] && new T.MeshBasicMaterial({ map: blueprint(types[id]) });
  const keyboard = id===7 && new T.MeshBasicMaterial({map:blueprint('storage')});
  const edges = new Map();
  const pieces = [];
  model.traverse(node => {
    if (!node.isMesh) return;
    const {geometry,material} = node;
    const curved = geometry.type==='SphereGeometry' || geometry.type==='CylinderGeometry';
    if (!edges.has(geometry)) edges.set(geometry,new T.EdgesGeometry(geometry,curved ? 4 : 17));
    const lines = new T.LineSegments(edges.get(geometry),outline);
    lines.scale.setScalar(1.003);
    lines.visible = false;
    node.add(lines);
    pieces.push({node,lines,material});
  });
  const panels = [];
  function insert(w,h,x,y,z,tilt=0,material=circuit) {
    const panel = new T.Mesh(new T.PlaneGeometry(w,h),material);
    panel.position.set(x,y,z); panel.rotation.x=tilt; panel.visible=false;
    model.add(panel); panels.push(panel);
  }
  if (id===7) insert(5.69,3.59,0,.185,0,-Math.PI/2,keyboard);
  if (id===1) {
    for (const side of [-1,1]) {
      const panel = new T.Mesh(new T.CircleGeometry(1,64),circuit);
      panel.position.set(side*2,side*.46+1.284,0);
      panel.rotation.x = -Math.PI/2;
      panel.visible=false;
      model.add(panel); panels.push(panel);
    }
  }
  if (id===3) for(const i of [-1,0,1]) insert(1.58,1.35,i*2.08,(i===0?1.17:-.65)+1.28,0,-Math.PI/2);
  if (id===2) insert(1.8,1.12,-.19,-.22,.84);
  return {
    render(renderer,scene,camera,width,height,split) {
      renderer.autoClear=false;
      renderer.clear();
      renderer.setScissorTest(true);
      const cut = Math.round(width*split/100);
      if (cut>0) {
        renderer.setScissor(0,0,cut,height);
        renderer.render(scene,camera);
      }
      if (cut<width) {
        renderer.setScissor(cut,0,width-cut,height);
        for (const {node,lines,material} of pieces) {
          node.material = material.map ? circuit : surface;
          lines.visible = true;
        }
        for (const panel of panels) panel.visible=true;
        renderer.render(scene,camera);
        for (const {node,lines,material} of pieces) {
          node.material=material;
          lines.visible=false;
        }
        for (const panel of panels) panel.visible=false;
      }
      renderer.setScissorTest(false);
    },
    dispose() {
      edges.forEach(edge=>edge.dispose());
      panels.forEach(panel=>panel.geometry.dispose());
      for (const layer of [circuit,keyboard]) {
        if (layer) { layer.map.dispose(); layer.dispose(); }
      }
      surface.dispose(); outline.dispose();
    },
  };
}
