import * as THREE from "three";

// Fold the wings and the central keel around a shared nose.
export function createGlider(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setSize(384, 384, false);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-62, 62, 62, -62, 0.1, 500);
  camera.position.z = 180;
  const plane = new THREE.Group();
  scene.add(plane);
  const points = [
    [58, 0, 0],
    [-47, 39, 7],
    [-27, 5, 0],
    [-31, 0, -25],
    [-27, -5, 0],
    [-47, -39, 7],
  ];
  const panels = [0x478aff, 0x0c389c, 0x0e4ad7, 0x165aff].map((color, i) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute([...points[0], ...points[i + 1], ...points[i + 2]], 3),
    );
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
    plane.add(mesh);
    return mesh;
  });
  const sun = new THREE.DirectionalLight(0xffffff, 2.9);
  sun.position.set(1, 3, 3);
  scene.add(sun, new THREE.AmbientLight(0xffffff, 1.35));
  return {
    draw(bank: number) {
      plane.rotation.set(bank, 0.08, 0.025);
      renderer.render(scene, camera);
    },
    dispose() {
      for (const mesh of panels) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      renderer.dispose();
    },
  };
}
