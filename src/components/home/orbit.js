import {
  Mesh, OrthographicCamera, Scene, ShaderMaterial, SphereGeometry, Texture, TorusGeometry, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Work in the portrait's 1000-unit square. Only shade the glass, leaving
// the photograph and circle in the underlying, resolution-independent SVG.
const vertexShader = `
  varying vec3 n;
  varying vec3 p;
  void main() {
    n = normalMatrix * normal;
    p = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }
`;

const fragmentShader = `
  varying vec3 n;
  varying vec3 p;
  uniform sampler2D photo;
  uniform vec4 bounds;
  uniform float phase;

  float highlight(float x, float width) { return exp(-x*x / (width*width)); }

  void main() {
    // Match the SVG color key so the far side passes behind the shoulders.
    float visibility = 1.;
    if (p.z < 0.) {
      vec2 screen = vec2(500. + p.x, 500. - p.y);
      vec2 uv = (screen - bounds.xy) / bounds.zw;
      vec3 delta = abs(texture2D(photo, uv).rgb - vec3(240.,128.,128.)/255.);
      if (distance(screen, vec2(500.,550.)) < 427.) {
        visibility -= clamp(dot(delta,vec3(8.)) - .07, 0., 1.);
      }
      if (length((screen - vec2(509.,250.))/vec2(105.,134.)) < 1.) visibility = 0.;
    }
    vec3 normal = normalize(n);
    vec3 r = reflect(vec3(0.,0.,-1.), normal);
    float rim = 1. - max(normal.z, 0.);
    float angle = atan(p.y+99.,p.x);
    float light = .5 + .5*sin(3.*angle + 2.4*r.y + phase);
    vec3 blue = mix(vec3(.045,.20,.88), vec3(.36,.67,1.), light);
    blue = mix(blue,vec3(.87,.97,1.),.64*highlight(rim-.52,.17));
    blue += vec3(.36)*highlight(r.y-.65,.12);
    blue += vec3(.58)*highlight(rim-.72,.058);
    blue += vec3(.29)*highlight(r.x+.51,.095);
    blue *= 1.-.36*smoothstep(.76,1.,rim);
    gl_FragColor = vec4(blue, visibility * (.79 + .2*rim));
  }
`;

export function mountOrbit(host, image, photo) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new OrthographicCamera(-500, 500, 500, -500, 1, 2400);
  camera.position.z = 1200;
  const scene = new Scene();
  const texture = new Texture(image);
  texture.flipY = false;
  texture.needsUpdate = true;
  const material = new ShaderMaterial({
    transparent: true, vertexShader, fragmentShader,
    uniforms: {
      photo: { value: texture },
      bounds: { value: [photo.x, photo.y, photo.width, photo.height] },
      phase: { value: 0 },
    },
  });
  const ring = new Mesh(new TorusGeometry(513, 24, 48, 192), material);
  ring.position.y = -99;
  const cube = new Mesh(new RoundedBoxGeometry(85, 85, 85, 5, 16), material);
  const bead = new Mesh(new SphereGeometry(31, 40, 24), material);
  scene.add(ring, cube, bead);
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  let frame, visible = false, x = 0, y = 0, scroll = 0;
  let tilt = -1.264, twist = .49, lastTick = 0, distance = 1;
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || context.isContextLost()) return;
    const delta = Math.min(now - lastTick, 64);
    const t = now / 1000;
    const ease = 1 - Math.exp(-delta / 85);
    tilt += (-1.264 + y*.10 + .16*Math.sin(scroll * Math.PI) + .024*Math.sin(t*1.1) - tilt) * ease;
    twist += (.49 + x*.10 - scroll*1.04 + .023*Math.sin(t*.85) - twist) * ease;
    // Keep the glass inside the canvas as the ellipse flattens on scroll.
    ring.scale.setScalar(Math.min(1, 492 / (513 * Math.cos(twist) + 30)));
    ring.rotation.set(tilt, 0, twist, 'ZXY');
    cube.position.set(-346 + x*9, 285 + 10*Math.sin(t*1.2) + scroll*90, 140);
    cube.rotation.set(.48 + y*.2, .6 + .23*Math.cos(t*.8) + scroll*2, .38 + scroll);
    bead.position.set(397 - x*13, -323 + 12*Math.cos(t*.9) + scroll*110, 140);
    material.uniforms.phase.value = t*.65 + scroll*7 + x;
    renderer.render(scene, camera);
    host.classList.add('has-orbit');
    lastTick = now;
    frame = requestAnimationFrame(draw);
  }
  function start() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    distance = Math.max(1, host.clientHeight * .78);
    track();
    const size = Math.min(1400, Math.round(host.clientWidth * Math.min(devicePixelRatio, 2)));
    renderer.setSize(size, size, false);
  }
  function point(e) {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX / innerWidth * 2 - 1;
    y = e.clientY / innerHeight * 2 - 1;
  }
  function track() { scroll = Math.max(0, Math.min(1, window.scrollY / distance)); }
  function lost() { host.classList.remove('has-orbit'); }
  const sizeObserver = new ResizeObserver(resize);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { track(); start(); }
  });
  resize();
  sizeObserver.observe(host);
  observer.observe(host);
  window.addEventListener('pointermove', point);
  window.addEventListener('scroll', track, { passive: true });
  document.addEventListener('visibilitychange', start);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', start);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    sizeObserver.disconnect();
    window.removeEventListener('pointermove', point);
    window.removeEventListener('scroll', track);
    document.removeEventListener('visibilitychange', start);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', start);
    lost();
    canvas.remove();
    for (const mesh of [ring, cube, bead]) mesh.geometry.dispose();
    texture.dispose();
    material.dispose();
    renderer.dispose();
  };
}
