import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PointLight,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer
} from 'three';
import { getOrganicStarRadius } from './organic-star-shape.js';

export function createOrganicStar({ canvas, mobile = false }) {
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0, 0, 7.1);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.25));

  const widthSegments = mobile ? 30 : 46;
  const geometry = new SphereGeometry(1.42, widthSegments, Math.round(widthSegments * 0.72));
  const positions = geometry.attributes.position;

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const z = positions.getZ(index);
    const angle = Math.atan2(y, x);
    const latitudeSoftening = Math.max(0.18, 1 - Math.pow(Math.abs(z) / 1.55, 1.7));
    const silhouette = 1 + (getOrganicStarRadius(angle) - 1) * latitudeSoftening;
    const softAsymmetry = 1 + Math.sin(angle * 2 - 0.4) * 0.018;
    const depthCrown = 1 - Math.pow(Math.min(1, Math.abs(z) / 1.45), 1.65) * 0.08;

    positions.setXYZ(
      index,
      x * silhouette * softAsymmetry,
      y * silhouette / softAsymmetry,
      z * 0.78 * depthCrown + Math.sin(angle * 3) * 0.025 * latitudeSoftening
    );
  }

  geometry.computeVertexNormals();

  const material = new MeshStandardMaterial({
    color: 0xd94024,
    roughness: 0.62,
    metalness: 0.01
  });
  const mesh = new Mesh(geometry, material);
  mesh.rotation.set(-0.14, -0.34, -0.08);
  scene.add(mesh);

  const ambient = new HemisphereLight(0xfff8ee, 0x64180f, 1.55);
  const key = new DirectionalLight(0xfff7ed, 3.2);
  const rim = new PointLight(0xff8a62, 9, 9, 2);
  const fill = new DirectionalLight(0x8fa7c4, 0.7);
  key.position.set(-3.4, 4.8, 5.5);
  rim.position.set(3.7, -2.2, 2.4);
  fill.position.set(2.5, 1.2, -4);
  scene.add(ambient, key, rim, fill);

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
