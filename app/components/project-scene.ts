import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { gsap } from "gsap";

type Device = "laptop" | "browser" | "window" | "phone" | "landscape";
export interface DeviceScene {
  scroll(progress: number): void;
  setVisible(visible: boolean): void;
  dispose(): void;
}

function outline(width: number, height: number, radius: number) {
  const w = width / 2,
    h = height / 2,
    r = radius;
  return new THREE.Shape()
    .moveTo(-w + r, -h)
    .lineTo(w - r, -h)
    .quadraticCurveTo(w, -h, w, -h + r)
    .lineTo(w, h - r)
    .quadraticCurveTo(w, h, w - r, h)
    .lineTo(-w + r, h)
    .quadraticCurveTo(-w, h, -w, h - r)
    .lineTo(-w, -h + r)
    .quadraticCurveTo(-w, -h, -w + r, -h);
}

// Use a flat, rounded front face so small text stays sharp at oblique angles.
function display(width: number, height: number, radius: number, map: THREE.Texture) {
  const geometry = new THREE.ShapeGeometry(outline(width, height, radius));
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) / width + 0.5, uv.getY(i) / height + 0.5);
  }
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map }));
  mesh.position.z = 0.081;
  return mesh;
}

export function createDeviceScene(
  canvas: HTMLCanvasElement,
  device: Device,
  sources: string[],
  reduced: boolean,
  ready: () => void,
): DeviceScene {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) throw new Error("WebGL unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const camera = new THREE.OrthographicCamera(-4, 4, 2.5, -2.5, 0.1, 50);
  camera.position.z = 14;
  const scene = new THREE.Scene();
  const rig = new THREE.Group();
  scene.add(rig, new THREE.HemisphereLight(0xf4faff, 0x576780, 1.65));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 8, 4);
  const edge = new THREE.DirectionalLight(0xc6e5ff, 3.3);
  edge.position.set(5, 1, -3);
  scene.add(key, edge);

  const metal = new THREE.MeshPhongMaterial({ color: 0xbac2cf, specular: 0xf8fdff, shininess: 50 });
  const dark = new THREE.MeshPhongMaterial({ color: 0x10151d, specular: 0x485467, shininess: 26 });
  const rim = new THREE.MeshPhongMaterial({ color: 0x69727f, specular: 0xdcecff, shininess: 25 });
  const box = (
    parent: THREE.Group,
    size: [number, number, number],
    xyz: [number, number, number],
    material: THREE.Material,
    radius = 0.05,
  ) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, radius), material);
    mesh.position.set(...xyz);
    parent.add(mesh);
  };

  const state = { progress: 0.5, entrance: reduced ? 0 : 1 };
  let disposed = false;
  let visible = false;
  let frame = 0;
  let loaded = false;
  const laptop = device === "laptop";
  const landscape = device === "landscape";
  const phone = device === "phone";
  const browser = device === "browser";
  const single = laptop || landscape;
  const hinge = new THREE.Group();
  if (laptop) {
    rig.add(hinge);
    hinge.position.set(0, -1.14, -0.86);
    box(rig, [5.94, 0.145, 3.18], [0, -1.22, 0.71], metal, 0.07);
    box(rig, [5.84, 0.06, 3.07], [0, -1.312, 0.71], rim);
    box(rig, [5.12, 0.085, 0.15], [0, -1.139, -0.79], dark);
    box(rig, [1.94, 0.02, 1.03], [0, -1.15, 1.65], rim);
    box(rig, [1.9, 0.02, 0.995], [0, -1.145, 1.65], metal);
    box(rig, [1.06, 0.045, 0.08], [0, -1.18, 2.27], rim);
    // Batch the keyboard into a single draw call.
    const keys = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 15; col++) {
        if (row === 5 && col > 4 && col < 10) continue;
        const space = row === 5 && col === 4;
        const keycap = new RoundedBoxGeometry(space ? 1.89 : 0.29, 0.044, 0.246, 1, 0.02);
        keycap.translate((col - 7) * 0.32 + (space ? 0.8 : 0), -1.13, -0.47 + row * 0.28);
        keys.push(keycap);
      }
    }
    rig.add(new THREE.Mesh(mergeGeometries(keys), dark));
    keys.forEach((keycap) => keycap.dispose());
  }

  const loader = new THREE.TextureLoader();
  const textures = sources.map((path) => {
    const texture = loader.load(path, () => {
      if (disposed) return;
      loaded = textures.every((t) => !!t.image);
      if (loaded) schedule();
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return texture;
  });

  const panels = textures.map((texture, index) => {
    const panel = new THREE.Group();
    const w = laptop ? 5.72 : landscape ? 5.96 : phone ? 1.75 : browser ? 5.2 : 2.68;
    const h = laptop
      ? 2.82
      : landscape
        ? 2.75
        : phone
          ? 3.79
          : browser
            ? index === 0
              ? 2.66
              : 3.25
            : index === 2
              ? 3.55
              : 3.26;
    const mobile = phone || landscape;
    const bar = browser ? 0.17 : 0;
    const radius = mobile ? 0.25 : 0.06;
    if (mobile || device === "window") {
      const frame = new THREE.ExtrudeGeometry(outline(w + 0.14, h + 0.14, radius + 0.07), {
        depth: 0.11,
        bevelSize: 0.025,
        bevelThickness: 0.022,
        bevelSegments: 3,
        curveSegments: 8,
      });
      frame.translate(0, 0, -0.055);
      panel.add(new THREE.Mesh(frame, [dark, mobile ? metal : rim]));
    } else {
      box(panel, [w + 0.19, h + 0.19 + bar, 0.14], [0, bar / 2, -0.012], laptop ? metal : rim, 0.07);
      box(panel, [w + 0.15, h + 0.15 + bar, 0.09], [0, bar / 2, 0.03], dark, 0.045);
    }
    const face = display(w, h, radius, texture);
    panel.add(face);
    if (mobile) {
      for (const side of [-1, 1]) {
        if (phone) box(panel, [0.038, 0.39, 0.09], [side * (w / 2 + 0.1), 0.41, 0], rim);
        else box(panel, [0.43, 0.035, 0.09], [-1.35, side * (h / 2 + 0.1), 0], rim);
      }
    }
    if (browser) {
      [0xff8278, 0xfac669, 0x77d998].forEach((color, i) => {
        const dot = new THREE.Mesh(
          new THREE.CircleGeometry(0.036, 12),
          new THREE.MeshBasicMaterial({ color }),
        );
        dot.position.set(-w / 2 + 0.08 + i * 0.13, h / 2 + 0.126, 0.081);
        panel.add(dot);
      });
    }
    const slot = new THREE.Group();
    if (laptop) panel.position.y = 1.51;
    slot.add(panel);
    (laptop ? hinge : rig).add(slot);
    if (!single) {
      const side = index === 2 ? -1 : index;
      const scale = !side ? 1 : phone ? 0.82 : browser ? 0.86 : 0.84;
      panel.position.set(side * (browser ? 0.82 : 1.61), side && browser ? 0.28 : 0, side ? -1.28 : 0);
      panel.rotation.set(0, -side * 0.36, -side * (browser ? 0.14 : 0.11));
      panel.scale.setScalar(scale);
    }
    return { slot, panel };
  });

  let last = 0;
  let shown = false;
  function render(now: number) {
    frame = 0;
    if (!visible || !loaded || disposed) return;
    if (reduced || now - last > 31) {
      last = now;
      const t = reduced ? 0 : now * 0.001;
      const p = reduced ? 0.5 : state.progress;
      const entrance = Math.max(state.entrance, 1 - THREE.MathUtils.smoothstep(p, 0.04, 0.35));
      const angle = laptop ? -0.32 : browser ? 0.19 : phone ? 0.12 : -0.18;
      rig.rotation.set(
        (laptop ? 0.255 : 0.065) + (p - 0.5) * 0.22,
        angle + entrance * 0.4 + (p - 0.5) * 0.54 + Math.sin(t * 0.72) * 0.042,
        (browser ? -0.045 : 0.038) + entrance * 0.12,
      );
      rig.position.y = (laptop ? -0.12 : 0) + Math.sin(t * 1.04) * 0.055 - entrance * 0.6;
      rig.scale.setScalar(1 - entrance * 0.15);
      hinge.rotation.x = -0.135 + entrance * 1.15;
      if (!single) {
        for (const { slot, panel } of panels) {
          slot.position.x = -panel.position.x * entrance * 0.9;
          slot.rotation.z = panel.position.x * entrance * 0.17;
        }
      }
      renderer.render(scene, camera);
      if (!shown) {
        shown = true;
        if (!reduced) gsap.to(state, { entrance: 0, duration: 1.05, ease: "power3.out" });
        ready();
      }
    }
    if (!reduced) schedule();
  }
  function schedule() {
    if (!frame && visible && loaded && !disposed) frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const vertical = Math.max(5.1, (phone || device === "window" ? 6.28 : 7.45) / aspect);
    camera.top = vertical / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    schedule();
  });
  resize.observe(canvas);

  return {
    scroll(progress) {
      state.progress = progress;
    },
    setVisible(value) {
      visible = value;
      if (value) schedule();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      gsap.killTweensOf(state);
      textures.forEach((texture) => texture.dispose());
      const materials = new Set<THREE.Material>();
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh) {
          node.geometry.dispose();
          if (Array.isArray(node.material)) node.material.forEach((material) => materials.add(material));
          else materials.add(node.material);
        }
      });
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      if (!canvas.isConnected) renderer.forceContextLoss();
    },
  };
}
