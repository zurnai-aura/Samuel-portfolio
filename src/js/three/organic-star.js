import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer
} from 'three';

export function createOrganicStar({ canvas, mobile = false }) {
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0, 0, 6.7);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.5));

  const widthSegments = mobile ? 36 : 56;
  const geometry = new SphereGeometry(1.45, widthSegments, Math.round(widthSegments * 0.7));
  const positions = geometry.attributes.position;

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const z = positions.getZ(index);
    const angle = Math.atan2(y, x);
    const latitudeSoftening = Math.max(0.2, 1 - Math.abs(z) / 1.7);
    const lobe = 1 + Math.cos(angle * 5) * 0.14 * latitudeSoftening;

    positions.setXYZ(
      index,
      x * lobe + Math.sin(y * 1.7) * 0.08,
      y * lobe,
      z * 0.72 + Math.sin(angle * 2) * 0.04
    );
  }

  geometry.computeVertexNormals();

  const material = new MeshStandardMaterial({
    color: 0xe44727,
    roughness: 0.82,
    metalness: 0.02
  });
  const mesh = new Mesh(geometry, material);
  mesh.rotation.set(-0.18, -0.28, -0.12);
  scene.add(mesh);

  const ambient = new HemisphereLight(0xf3f0e8, 0x6f1c10, 2.25);
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(-3, 4, 5);
  scene.add(ambient, key);

  function resize(width, height) {
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function render() {
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  }

  return { mesh, scene, camera, renderer, resize, render, dispose };
}
