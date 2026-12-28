import * as THREE from 'three';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
// Large softboxes give the enamel and polished band continuous reflections.
function studioLighting(renderer: THREE.WebGLRenderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x514857);
  const plane = new THREE.PlaneGeometry();
  const panels = [
    { x: -3, y: 3, z: 2, width: 2, height: 5, power: 9 },
    { x: 4, y: 1, z: 1, width: .9, height: 5, power: 6 },
    { x: 0, y: 4, z: -3, width: 8, height: 2, power: 13 },
    { x: -1, y: -3, z: 1, width: 5, height: 4, power: .65 },
  ].map(({ x, y, z, width, height, power }) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setScalar(power);
    const panel = new THREE.Mesh(plane, material);
    panel.position.set(x, y, z);
    panel.scale.set(width, height, 1);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
    return panel;
  });
  const generator = new THREE.PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, .025);
  generator.dispose();
  plane.dispose();
  panels.forEach(panel => panel.material.dispose());
  return environment;
}

function smoothUnion(a: number, b: number, blend: number) {
  const overlap = Math.max(0, blend - Math.abs(a - b));
  return Math.min(a, b) - overlap * overlap / (4 * blend);
}

function createMolar() {
  const size = 72;
  const enamel = new THREE.MeshPhysicalMaterial({
    vertexColors: true, roughness: .23, clearcoat: .85, clearcoatRoughness: .09,
  });
  const tooth = new MarchingCubes(size, enamel, false, false, 50000);
  tooth.isolation = 0;
  // Blend four rounded cusps into a broad crown and two tapered roots.
  for (let index = 0; index < size ** 3; index++) {
    const x = (index % size) * 2 / size - 1;
    const y = (Math.floor(index / size) % size) * 2 / size - 1;
    const z = Math.floor(index / (size * size)) * 2 / size - 1;
    const grooveX = x + .03 * Math.sin(11 * z);
    const grooveZ = z + .024 * Math.sin(14 * x);
    const fissure = Math.exp(-95 * grooveX ** 2) + Math.exp(-110 * grooveZ ** 2);
    const crown = Math.cbrt(
      Math.abs((x + .025 * z) / .625) ** 3 +
      Math.abs((y - .35) / .41) ** 3 + Math.abs(z / .52) ** 3
    ) - 1;
    const cusp = Math.hypot(
      (Math.abs(x) - .28) / .34, (y - .55 - .05 * x + .06 * z) / .33,
      (Math.abs(z) - .22) / .3
    ) - 1;
    const surface = smoothUnion(crown, cusp, .42) +
      .092 * fissure * THREE.MathUtils.smoothstep(y, .48, .8);
    const depth = THREE.MathUtils.clamp(-y / .88, 0, 1);
    const bend = .055 * depth ** 3;
    const center = .25 + .095 * Math.sin(depth * 2.45);
    const radius = .292 - .195 * depth + .018 * x;
    // A curved shaft with a rounded tip instead of a conical endpoint.
    const tip = Math.min(0, y + .74) / .14;
    const root = Math.hypot(
      (Math.abs(x - bend) - center) / radius,
      (z - .035 * depth) / (.37 - .2 * depth),
      tip, Math.max(0, y + .1) / .36
    ) - 1;
    tooth.field[index] = -smoothUnion(surface, root, .46);
  }
  tooth.update();
  const positions = tooth.geometry.getAttribute('position');
  const colors = new THREE.BufferAttribute(new Float32Array(positions.count * 3), 3);
  const ivory = new THREE.Color(0xffdfc6);
  const pearl = new THREE.Color(0xf3f7ff);
  const color = new THREE.Color();
  for (let i = 0; i < tooth.geometry.drawRange.count; i++) {
    const y = positions.getY(i);
    color.copy(ivory).lerp(pearl, THREE.MathUtils.smoothstep(y, -.78, .35));
    const contact = THREE.MathUtils.smoothstep(y, -.88, -.67);
    color.multiplyScalar(.8 + .2 * contact);
    colors.setXYZ(i, color.r, color.g, color.b);
  }
  tooth.geometry.setAttribute('color', colors);
  tooth.frustumCulled = false;
  return tooth;
}

export function mountScene(canvas: HTMLCanvasElement) {
  const stage = canvas.parentElement!;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const environment = studioLighting(renderer);
  scene.environment = environment.texture;
  scene.environmentIntensity = .85;
  const camera = new THREE.OrthographicCamera(-1, 1, 1.16, -1.16, .1, 20);
  camera.position.set(0, 1.65, 7);
  camera.lookAt(0, -.06, 0);
  const tooth = createMolar();
  const ring = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(1, -.05), new THREE.Vector2(1.014, -.05),
      new THREE.Vector2(1.02, -.042), new THREE.Vector2(1.026, 0),
      new THREE.Vector2(1.02, .042),
      new THREE.Vector2(1.014, .05), new THREE.Vector2(1, .05),
      new THREE.Vector2(1, -.05),
    ], 128),
    new THREE.MeshPhysicalMaterial({
      color: 0xc31c52, metalness: .62, roughness: .24, clearcoat: 1,
      transparent: true, opacity: .91,
    })
  );
  ring.position.y = .09;
  const base = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0, -.075), new THREE.Vector2(.89, -.075),
      new THREE.Vector2(.918, -.065), new THREE.Vector2(.92, -.05),
      new THREE.Vector2(.92, .05), new THREE.Vector2(.913, .068),
      new THREE.Vector2(.895, .075), new THREE.Vector2(0, .075),
    ], 96),
    new THREE.MeshStandardMaterial({ color: 0xe6d6df, roughness: .32 })
  );
  base.position.y = -.955;
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.3),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 point;
        void main() {
          point = uv - 0.5;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `varying vec2 point;
        void main() {
          vec2 delta = vec2(abs(point.x - .032) - .183, point.y - .027);
          float shade = .62 * exp(-180. * dot(delta, delta)) + .18 * exp(-14. * dot(point, point));
          gl_FragColor = vec4(.35, .08, .16, shade);
        }`,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  base.add(shadow);
  shadow.position.y = .076;
  const light = new THREE.DirectionalLight(0xffeeee, 1.25);
  light.position.set(-3, 4, 3);
  const rim = new THREE.DirectionalLight(0xc9dcff, 2.4);
  rim.position.set(2, 3, -4);
  const fill = new THREE.HemisphereLight(0xf5f9ff, 0xffdfd5, .72);
  scene.add(tooth, ring, base, light, rim, fill);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let angle = .18;
  let tilt = 0;
  let dragStart = 0;
  let dragging = false;
  let frame = 0;
  function draw(time: number) {
    const phase = reduced.matches ? 0 : time / 1500;
    tooth.rotation.y = angle + .17 * Math.sin(phase);
    shadow.rotation.z = tooth.rotation.y;
    ring.rotation.set(.1 + tilt, 0, .26 + .08 * Math.sin(phase));
    renderer.render(scene, camera);
    canvas.dataset.ready = '';
    if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (visible) draw(performance.now());
  }
  const resize = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!height || !width) return;
    renderer.setSize(width, height, false);
    camera.right = 1.16 * width / height;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    refresh();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer.observe(canvas);
  const events = new AbortController();
  const options = { signal: events.signal };
  reduced.addEventListener('change', refresh, options);
  canvas.addEventListener('pointerdown', event => {
    dragging = true;
    dragStart = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  }, options);
  canvas.addEventListener('lostpointercapture', () => { dragging = false; }, options);
  stage.addEventListener('pointermove', event => {
    if (dragging) {
      angle += (event.clientX - dragStart) * .016;
      dragStart = event.clientX;
      if (reduced.matches) refresh();
    }
    if (reduced.matches) return;
    const bounds = stage.getBoundingClientRect();
    tilt = ((event.clientY - bounds.top) / bounds.height - .5) * .22;
    stage.style.setProperty('--orbit-turn', ((event.clientX - bounds.left) / bounds.width - .5) * 18 + 'deg');
  }, options);
  stage.addEventListener('pointerleave', () => {
    tilt = 0;
    stage.style.removeProperty('--orbit-turn');
  }, options);
  return () => {
    events.abort();
    resize.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
    for (const mesh of [tooth, ring, base, shadow]) {
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach(material => material.dispose());
    }
    environment.dispose();
    renderer.dispose();
    canvas.removeAttribute('data-ready');
  };
}
