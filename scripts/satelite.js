import * as THREE from "three";
import { GLTFLoader } from "three/addons/GLTFLoader.js";

const URL_MODELO = "./assets/3d/satellite.glb";

const recipiente = document.getElementById("satelite");

function obterViewport() {
  return {
    largura: recipiente.clientWidth || 1,
    altura: recipiente.clientHeight || 1,
  };
}

const cena = new THREE.Scene();

const { largura, altura } = obterViewport();

const camera = new THREE.PerspectiveCamera(45, largura / altura, 0.1, 100);
camera.position.set(0, 0, 7);

const renderizador = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});
renderizador.setSize(largura, altura);
renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderizador.outputColorSpace = THREE.SRGBColorSpace;
recipiente.appendChild(renderizador.domElement);

const luzPrincipal = new THREE.DirectionalLight(0xffffff, 3);
luzPrincipal.position.set(4, 6, 5);
cena.add(luzPrincipal);

const luzContorno = new THREE.DirectionalLight(0x22d3ee, 2);
luzContorno.position.set(-6, 2, -4);
cena.add(luzContorno);

const luzAmbiente = new THREE.AmbientLight(0x8aa0ff, 0.8);
cena.add(luzAmbiente);

const satelite = new THREE.Group();
cena.add(satelite);

let modeloPronto = false;
let rotacaoAlvoY = 0;
let rotacaoAlvoX = 0;

const carregador = new GLTFLoader();
carregador.load(
  URL_MODELO,
  (gltf) => {
    const modelo = gltf.scene;

    const caixa = new THREE.Box3().setFromObject(modelo);
    const tamanho = caixa.getSize(new THREE.Vector3());
    const centro = caixa.getCenter(new THREE.Vector3());

    modelo.position.sub(centro);
    modelo.position.y -= 0.75;

    const eixoMaximo = Math.max(tamanho.x, tamanho.y, tamanho.z) || 1;
    modelo.scale.setScalar(8 / eixoMaximo);

    satelite.add(modelo);
    modeloPronto = true;
  },
  undefined,
  (erro) => {
    console.error("Erro ao carregar o satélite:", erro);
  },
);

let rotacaoScrollY = 0;

function obterProgressoSecao() {
  const retangulo = recipiente.getBoundingClientRect();
  const progresso =
    (window.innerHeight - retangulo.top) /
    (window.innerHeight + retangulo.height);
  return Math.min(Math.max(progresso, 0), 1);
}

function aoRolar() {
  const progresso = obterProgressoSecao();
  rotacaoScrollY = progresso * Math.PI * 4;
  rotacaoAlvoX = (progresso - 0.5) * Math.PI * 0.5;
}

function aoRedimensionar() {
  const { largura, altura } = obterViewport();
  camera.aspect = largura / altura;
  camera.updateProjectionMatrix();
  renderizador.setSize(largura, altura);
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener("scroll", aoRolar, { passive: true });
window.addEventListener("resize", aoRedimensionar);

aoRolar();

const temporizador = new THREE.Clock();
let rotacaoOciosaY = 0;

function animar() {
  requestAnimationFrame(animar);

  const tempoDecorrido = temporizador.getElapsedTime();

  if (modeloPronto) {
    rotacaoOciosaY = tempoDecorrido * 0.15;
    rotacaoAlvoY = rotacaoScrollY + rotacaoOciosaY;

    satelite.rotation.y += (rotacaoAlvoY - satelite.rotation.y) * 0.08;
    satelite.rotation.x += (rotacaoAlvoX - satelite.rotation.x) * 0.08;
  }

  renderizador.render(cena, camera);
}

animar();
