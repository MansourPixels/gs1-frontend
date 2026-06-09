import * as THREE from "three";
import { GLTFLoader } from "three/addons/GLTFLoader.js";

const MODEL_URL = "./assets/3d/earth.glb";

const container = document.getElementById("terra");

if (container) {
  function getViewport() {
    return {
      width: container.clientWidth || 1,
      height: container.clientHeight || 1,
    };
  }

  const scene = new THREE.Scene();

  const { width, height } = getViewport();

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, 6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const keyLight = new THREE.DirectionalLight(0xffffff, 3);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x22d3ee, 2);
  rimLight.position.set(-6, 2, -4);
  scene.add(rimLight);

  const ambient = new THREE.AmbientLight(0x8aa0ff, 0.8);
  scene.add(ambient);

  const terra = new THREE.Group();
  scene.add(terra);

  let modelReady = false;
  let rotacaoY = 0;
  let rotacaoX = 0;
  let arrastando = false;
  let ponteiroAnterior = { x: 0, y: 0 };

  const loader = new GLTFLoader();
  loader.load(
    MODEL_URL,
    (gltf) => {
      const model = gltf.scene;

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      model.position.sub(center);

      const maxAxis = Math.max(size.x, size.y, size.z) || 1;
      model.scale.setScalar(5 / maxAxis);

      terra.add(model);
      modelReady = true;
    },
    undefined,
    (error) => {
      console.error("Erro ao carregar a Terra:", error);
    },
  );

  function onResize() {
    const { width, height } = getViewport();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  function iniciarArrasto(evento) {
    arrastando = true;
    ponteiroAnterior = { x: evento.clientX, y: evento.clientY };
    container.setPointerCapture(evento.pointerId);
    container.classList.add("arrastando");
  }

  function moverArrasto(evento) {
    if (!arrastando) {
      return;
    }

    const deltaX = evento.clientX - ponteiroAnterior.x;
    const deltaY = evento.clientY - ponteiroAnterior.y;

    rotacaoY += deltaX * 0.005;
    rotacaoX += deltaY * 0.005;
    rotacaoX = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotacaoX));

    ponteiroAnterior = { x: evento.clientX, y: evento.clientY };
  }

  function encerrarArrasto(evento) {
    if (!arrastando) {
      return;
    }

    arrastando = false;
    container.releasePointerCapture(evento.pointerId);
    container.classList.remove("arrastando");
  }

  container.addEventListener("pointerdown", iniciarArrasto);
  container.addEventListener("pointermove", moverArrasto);
  container.addEventListener("pointerup", encerrarArrasto);
  container.addEventListener("pointercancel", encerrarArrasto);
  window.addEventListener("resize", onResize);

  const timer = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = timer.getDelta();

    if (modelReady) {
      if (!arrastando) {
        rotacaoY += delta * 0.25;
      }

      terra.rotation.y = rotacaoY;
      terra.rotation.x = rotacaoX;
    }

    renderer.render(scene, camera);
  }

  animate();
}
