// Tiempos de la presentación, en milisegundos.
const TIEMPO_GIRO = 6500;
const TIEMPO_APERTURA = 1650;
const MOVIMIENTO_REDUCIDO = matchMedia('(prefers-reduced-motion: reduce)').matches;

const base = document.querySelector('#base');
const lid = document.querySelector('#lid');
const stage = document.querySelector('#stage');
const scene = document.querySelector('#scene');
const page = document.querySelector('#page');
const rig = document.querySelector('#rig');
const openButton = document.querySelector('#open');
const resetButton = document.querySelector('#reset');
const statusMessage = document.querySelector('#status');
const viewScrollButton = document.querySelector('#view-scroll');
const reading = document.querySelector('#reading');
const backButton = document.querySelector('#scroll-back');
let animationTimer;

const IMAGENES = {
  rollos: 'assets/imagenes/caja/rollos-pergamino.png',
  lazo: 'assets/imagenes/caja/lazo-dorado.png',
  nombre: 'assets/imagenes/caja/nombre-mdf.png',
};

// Coordenadas: X = largo, Y = ancho, Z = altura.
const colors = {
  top: '#ffffff', bottom: '#e7e6e3', front: '#fbfaf9',
  back: '#f2f0ee', left: '#f7f5f3', right: '#f0eeeb',
};

function createFace(parent, width, height, x, y, z, rotation, color, className = '') {
  const element = document.createElement('div');
  element.className = 'face ' + className;
  Object.assign(element.style, {
    width: width + 'px',
    height: height + 'px',
    marginLeft: -width / 2 + 'px',
    marginTop: -height / 2 + 'px',
    backgroundColor: color,
    transform: `translate3d(${x}px,${y}px,${z}px) ${rotation}`,
  });
  parent.append(element);
}

function createSolid(parent, x, y, z, width, depth, height, palette = {}, art = false) {
  const color = { ...colors, ...palette };
  createFace(parent, width, depth, x, y, z + height / 2, '', color.top, art ? 'art' : '');
  createFace(parent, width, depth, x, y, z - height / 2, 'rotateX(180deg)', color.bottom);
  createFace(parent, width, height, x, y + depth / 2, z, 'rotateX(-90deg)', color.front);
  createFace(parent, width, height, x, y - depth / 2, z, 'rotateX(90deg)', color.back);
  createFace(parent, height, depth, x - width / 2, y, z, 'rotateY(-90deg)', color.left);
  createFace(parent, height, depth, x + width / 2, y, z, 'rotateY(90deg)', color.right);
}

function createWalls(parent, width, depth, low, high, thickness, palette) {
  const height = high - low;
  const z = (low + high) / 2;
  createSolid(parent, 0, -(depth - thickness) / 2, z, width, thickness, height, palette);
  createSolid(parent, 0, (depth - thickness) / 2, z, width, thickness, height, palette);
  createSolid(parent, -(width - thickness) / 2, 0, z, thickness, depth - 2 * thickness, height, palette);
  createSolid(parent, (width - thickness) / 2, 0, z, thickness, depth - 2 * thickness, height, palette);
}

function createBox() {
  // Base hueca y tapa removible, construidas con superficies CSS.
  createSolid(base, 0, 0, -30.5, 508, 120, 3, { top: '#fffdfa' });
  createWalls(base, 508, 120, -29, 30, 2.8, {
    top: '#ffffff', back: '#f3f1ee', front: '#fbfaf8',
  });
  createSolid(lid, 0, 0, 32.5, 520, 126, 3, {}, true);
  createWalls(lid, 520, 126, -10, 31, 2.5, { top: '#ffffff' });
  for (const className of ['insert', 'contact']) {
    const element = document.createElement('div');
    element.className = className;
    base.append(element);
  }
}

// Tiras curvas para dar volumen al papel y al lazo.
function createRibbonSurface(url, width, height, offsetY, depthAt, steps, x0 = 0, x1 = 1) {
  const left = -width / 2 + width * x0;
  const stripWidth = width * (x1 - x0);
  for (let i = 0; i < steps; i++) {
    const v0 = i / steps;
    const v1 = (i + 1) / steps;
    const ya = (v0 - 0.5) * height + offsetY;
    const yb = (v1 - 0.5) * height + offsetY;
    const za = depthAt(v0);
    const zb = depthAt(v1);
    const length = Math.hypot(yb - ya, zb - za);
    const angle = Math.atan2(zb - za, yb - ya) * 180 / Math.PI;
    const element = document.createElement('div');
    element.className = 'scroll-surface';
    Object.assign(element.style, {
      width: stripWidth + 'px',
      height: length + 0.32 + 'px',
      left: left + stripWidth / 2 + 'px',
      top: (ya + yb) / 2 + 'px',
      marginLeft: -stripWidth / 2 + 'px',
      marginTop: -(length + 0.32) / 2 + 'px',
      backgroundImage: `url('${url}')`,
      backgroundSize: `${width}px ${(length + 0.32) * steps}px`,
      backgroundPosition: `${-width * x0}px ${-i * (length + 0.32)}px`,
      transform: `translateZ(${(za + zb) / 2}px) rotateX(${angle}deg)`,
    });
    base.append(element);
  }
}

function rollDepth(value) {
  const center = value < 0.5 ? 0.25 : 0.75;
  const distance = Math.min(1, Math.abs(value - center) / 0.25);
  return -8 + 12 * Math.sqrt(Math.max(0, 1 - distance * distance));
}

function bowDepth(value) {
  if (value < 0.19) return 8 + value * 15;
  if (value < 0.53) return 11 + Math.sin((value - 0.19) / 0.34 * Math.PI) * 3;
  if (value < 0.72) return 11 - (value - 0.53) * 23;
  return 6.63 - (value - 0.72) * 70;
}

function createWoodenName() {
  // Nueve siluetas superpuestas simulan el espesor del MDF.
  for (let i = 0; i <= 8; i++) {
    const element = document.createElement('img');
    element.src = IMAGENES.nombre;
    element.alt = '';
    element.className = 'wood ' + (i === 8 ? 'top' : 'edge');
    Object.assign(element.style, {
      width: 525 / 1500 * 520 + 'px',
      height: 335 / 355 * 126 + 'px',
      left: 715 / 1500 * 520 - 260 + 'px',
      top: '-63px',
      transform: `translateZ(${34.3 + i * 0.65}px)`,
    });
    lid.append(element);
  }
}

function resizeBox() {
  const scale = Math.min(1.13, (stage.clientWidth - 16) / 570, (stage.clientHeight - 8) / 385);
  rig.style.setProperty('--scale', Math.max(0.25, scale));
}

function enableOpening() {
  page.classList.add('ready');
  openButton.disabled = false;
  statusMessage.textContent = 'La invitación está lista para abrir.';
}

function startPresentation() {
  clearTimeout(animationTimer);
  viewScrollButton.disabled = true;
  page.classList.remove('ready', 'opened');
  stage.classList.remove('open');
  openButton.disabled = true;
  resetButton.disabled = true;
  scene.style.animation = 'none';
  // Reiniciar la animación después de pulsar «Volver a ver».
  void scene.offsetWidth;
  scene.style.animation = '';
  animationTimer = setTimeout(enableOpening, MOVIMIENTO_REDUCIDO ? 50 : TIEMPO_GIRO);
}

function openBox() {
  if (openButton.disabled) return;
  stage.classList.add('open');
  page.classList.add('opened');
  openButton.disabled = true;
  statusMessage.textContent = 'La caja se está abriendo.';
  animationTimer = setTimeout(() => {
    resetButton.disabled = false;
    viewScrollButton.disabled = false;
    statusMessage.textContent = 'La caja está abierta y contiene un pergamino de marfil con lazo dorado.';
  }, MOVIMIENTO_REDUCIDO ? 50 : TIEMPO_APERTURA);
}

function resetPresentation() {
  viewScrollButton.disabled = true;
  stage.classList.remove('open');
  page.classList.remove('opened');
  resetButton.disabled = true;
  animationTimer = setTimeout(startPresentation, MOVIMIENTO_REDUCIDO ? 50 : TIEMPO_APERTURA);
}

function showInvitation() {
  if (viewScrollButton.disabled) return;
  reading.hidden = false;
  reading.scrollTop = 0;
  document.body.classList.add('reading-open');
  page.inert = true;
  viewScrollButton.setAttribute('aria-expanded', 'true');
  backButton.focus({ preventScroll: true });
}

function hideInvitation() {
  reading.hidden = true;
  document.body.classList.remove('reading-open');
  page.inert = false;
  viewScrollButton.setAttribute('aria-expanded', 'false');
  viewScrollButton.focus({ preventScroll: true });
}

openButton.addEventListener('click', openBox);
resetButton.addEventListener('click', resetPresentation);
viewScrollButton.addEventListener('click', showInvitation);
backButton.addEventListener('click', hideInvitation);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !reading.hidden) hideInvitation();
});

createBox();
createRibbonSurface(IMAGENES.rollos, 444, 58, -6, rollDepth, 44);
createRibbonSurface(IMAGENES.lazo, 444, 92, 0, bowDepth, 40, 0.34, 0.66);
createWoodenName();
new ResizeObserver(resizeBox).observe(stage);
resizeBox();
startPresentation();

