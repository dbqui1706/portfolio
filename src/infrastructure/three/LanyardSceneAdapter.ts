import * as THREE from 'three';
import type {
  IAudioFeedbackService,
  ICanvasRenderer,
  IPhysicsBadgeSolver,
} from '../../core/ports/portfolioPorts';
import type { LanyardBadgeConfig } from '../../core/types/portfolio';

export interface LanyardSceneOptions {
  badgeConfig: LanyardBadgeConfig;
  portraitUrl: string;
  physicsSolver: IPhysicsBadgeSolver;
  audioService?: IAudioFeedbackService;
  onDragStateChange?: (dragging: boolean) => void;
}

function createRoundedCardShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Creates a flat rounded face geometry with normalized [0, 1] UVs so printed
 * front and back card textures align cleanly with the rounded physical card bevel.
 */
function createRoundedFaceGeometry(width: number, height: number, radius: number): THREE.ShapeGeometry {
  const shape = createRoundedCardShape(width, height, radius);
  const geometry = new THREE.ShapeGeometry(shape, 18);
  const pos = geometry.attributes.position;
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    uvs[i * 2] = (vx + width / 2) / width;
    uvs[i * 2 + 1] = (vy + height / 2) / height;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

/**
 * Draws a subtle matte photographic cardstock micro-grain pattern onto a canvas.
 */
function applyCardstockGrain(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  alpha: number
): void {
  const tile = document.createElement('canvas');
  tile.width = 128;
  tile.height = 128;
  const tCtx = tile.getContext('2d');
  if (!tCtx) return;

  const imgData = tCtx.createImageData(128, 128);
  const data = imgData.data;
  let seed = 4219;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const shade = 110 + (seed % 70);
    data[i] = shade;
    data[i + 1] = shade;
    data[i + 2] = shade;
    data[i + 3] = Math.round(alpha * 255);
  }
  tCtx.putImageData(imgData, 0, 0);

  const pattern = ctx.createPattern(tile, 'repeat');
  if (pattern) {
    ctx.save();
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
}

/**
 * Draws a realistic recessed die-cut lanyard punch slot near the top center of the card.
 */
function drawPunchSlotCutout(ctx: CanvasRenderingContext2D, centerX: number, topY: number): void {
  const slotW = 158;
  const slotH = 26;
  const slotR = 13;
  const x = centerX - slotW / 2;

  ctx.save();
  // Outer subtle rim highlight (bottom lip catches studio overhead light)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x - 1, topY + 1, slotW + 2, slotH + 1, slotR);
  ctx.stroke();

  // Recessed interior cavity
  const slotGrad = ctx.createLinearGradient(0, topY, 0, topY + slotH);
  slotGrad.addColorStop(0, '#07080a');
  slotGrad.addColorStop(0.55, '#17191e');
  slotGrad.addColorStop(1, '#262830');
  ctx.fillStyle = slotGrad;
  ctx.beginPath();
  ctx.roundRect(x, topY, slotW, slotH, slotR);
  ctx.fill();

  // Inner top shadow edge for physical thickness illusion
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + 1, topY + 1, slotW - 2, slotH - 2, slotR - 1);
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders a photorealistic, full-bleed vertical editorial ID pass texture.
 * Uses exact `object-fit: cover` math with portrait headroom bias and a refined
 * dark editorial bottom scrim with strictly monochrome typography.
 */
function createFrontTexture(
  config: LanyardBadgeConfig,
  portraitImg: HTMLImageElement | null
): THREE.CanvasTexture {
  const width = 1024;
  const height = 1448;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // 1. Full-bleed photographic portrait (or refined architectural charcoal fallback while loading)
  if (portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
    const imgAspect = portraitImg.naturalWidth / portraitImg.naturalHeight;
    const canvasAspect = width / height;
    let sx = 0;
    let sy = 0;
    let sw = portraitImg.naturalWidth;
    let sh = portraitImg.naturalHeight;

    if (imgAspect > canvasAspect) {
      sw = portraitImg.naturalHeight * canvasAspect;
      sx = (portraitImg.naturalWidth - sw) * 0.5;
    } else {
      // Top-anchored upper-torso studio portrait framing: preserves generous headroom below
      // the punch slot & clasp while framing face and crisp shirt naturally above the bottom scrim
      const portraitZoom = 1.07;
      sw = portraitImg.naturalWidth / portraitZoom;
      sh = sw / canvasAspect;
      sx = (portraitImg.naturalWidth - sw) * 0.56;
      sy = 0;
    }

    ctx.drawImage(portraitImg, sx, sy, sw, sh, 0, 0, width, height);

    // Subtle warm-neutral gallery contrast vignette so edges seat naturally into the bezel
    const vignette = ctx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      width * 0.3,
      width * 0.5,
      height * 0.5,
      height * 0.74
    );
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(1, 'rgba(8, 9, 12, 0.24)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  } else {
    // Calm studio graphite placeholder while the portrait loads
    const fallbackGrad = ctx.createLinearGradient(0, 0, width, height);
    fallbackGrad.addColorStop(0, '#272930');
    fallbackGrad.addColorStop(0.55, '#17191e');
    fallbackGrad.addColorStop(1, '#0d0e11');
    ctx.fillStyle = fallbackGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle architectural hairline grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1.5;
    for (let gx = 64; gx < width; gx += 96) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }
    for (let gy = 64; gy < height; gy += 96) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    // Minimalist monogram emblem
    const initials = config.fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
    ctx.fillStyle = 'rgba(245, 245, 247, 0.16)';
    ctx.font = '700 220px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials || 'AN', width / 2, height * 0.44);
  }

  // 2. Subtle top dark gradient veil for punch slot & top micro-header readability
  const topScrim = ctx.createLinearGradient(0, 0, 0, 240);
  topScrim.addColorStop(0, 'rgba(7, 8, 10, 0.48)');
  topScrim.addColorStop(0.55, 'rgba(7, 8, 10, 0.16)');
  topScrim.addColorStop(1, 'rgba(7, 8, 10, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, width, 240);

  // 3. Die-cut punch slot cutout
  drawPunchSlotCutout(ctx, width / 2, 58);

  // 4. Subtle top monochrome micro-header
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(245, 245, 247, 0.86)';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(config.organization, 66, 152);

  ctx.fillStyle = 'rgba(212, 212, 216, 0.82)';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('PRESS · STUDIO PASS', width - 66, 152);

  // 5. Refined editorial bottom dark gradient scrim over lower ~36% for crisp contrast over light attire
  const bottomScrimStart = height * 0.58;
  const bottomScrim = ctx.createLinearGradient(0, bottomScrimStart, 0, height);
  bottomScrim.addColorStop(0, 'rgba(7, 8, 10, 0)');
  bottomScrim.addColorStop(0.24, 'rgba(7, 8, 10, 0.48)');
  bottomScrim.addColorStop(0.44, 'rgba(7, 8, 10, 0.90)');
  bottomScrim.addColorStop(0.68, 'rgba(6, 7, 9, 0.97)');
  bottomScrim.addColorStop(1, 'rgba(5, 5, 7, 0.99)');
  ctx.fillStyle = bottomScrim;
  ctx.fillRect(0, bottomScrimStart, width, height - bottomScrimStart);

  // 6. High-contrast monochrome identity typography
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbfbfd';
  ctx.font = '700 72px "Space Grotesk", "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText(config.fullName, 66, 1172);

  ctx.fillStyle = '#d4d4d8';
  ctx.font = '600 26px "JetBrains Mono", monospace';
  ctx.fillText(config.roleTitle, 66, 1226);

  // Crisp hairline separator
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(66, 1268);
  ctx.lineTo(width - 66, 1268);
  ctx.stroke();

  // Bottom clearance code + minimalist monochrome barcode
  ctx.fillStyle = '#e4e4e7';
  ctx.font = '600 23px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(config.clearanceCode, 66, 1344);

  ctx.fillStyle = 'rgba(161, 161, 170, 0.85)';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(config.department, 66, 1378);

  const barWidths = [4, 10, 4, 7, 11, 4, 8, 4, 6, 11, 7, 4, 9, 5, 8, 4, 7, 10];
  const totalBarWidth = barWidths.reduce((acc, w) => acc + w + 6, -6);
  let bx = width - 66 - totalBarWidth;
  ctx.fillStyle = 'rgba(245, 245, 247, 0.84)';
  for (const bw of barWidths) {
    ctx.fillRect(bx, 1310, bw, 66);
    bx += bw + 6;
  }

  // 7. Subtle photographic cardstock micro-grain & inner hairline catch-light
  applyCardstockGrain(ctx, width, height, 0.032);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(14, 14, width - 28, height - 28, 46);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Renders a sleek matte obsidian card back with subtle brushed finish,
 * monochrome architecture credentials, and NFC emblem — zero blue.
 */
function createBackTexture(config: LanyardBadgeConfig): THREE.CanvasTexture {
  const width = 1024;
  const height = 1448;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Matte obsidian ceramic/PVC backplate
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#181a1f');
  bgGrad.addColorStop(0.5, '#121317');
  bgGrad.addColorStop(1, '#0b0c0f');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Ultra-subtle horizontal brushed micro-texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.016)';
  for (let y = 0; y < height; y += 4) {
    ctx.fillRect(0, y, width, 1);
  }

  // Matching punch slot cutout
  drawPunchSlotCutout(ctx, width / 2, 58);

  // Sleek dark encoding / magnetic strip
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 152, width, 114);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, 152, width, 2);
  ctx.fillRect(0, 266, width, 2);

  // Back headline (monochrome silver-white)
  ctx.fillStyle = '#f5f5f7';
  ctx.font = '600 28px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(config.backHeadline, 76, 378);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 412);
  ctx.lineTo(width - 76, 412);
  ctx.stroke();

  // Monochrome engineering specs list
  ctx.font = '500 26px "JetBrains Mono", monospace';
  config.backSpecs.forEach((line, idx) => {
    const yPos = 496 + idx * 78;
    ctx.fillStyle = 'rgba(161, 161, 170, 0.72)';
    ctx.fillText('—', 76, yPos);
    ctx.fillStyle = '#d4d4d8';
    ctx.fillText(line, 118, yPos);
  });

  // Minimalist monochrome NFC / Architecture mark
  const emblemX = width / 2;
  const emblemY = 1045;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(emblemX, emblemY, 118, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(emblemX, emblemY, 78, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle architectural registration ticks
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(emblemX - 146, emblemY);
  ctx.lineTo(emblemX - 124, emblemY);
  ctx.moveTo(emblemX + 124, emblemY);
  ctx.lineTo(emblemX + 146, emblemY);
  ctx.moveTo(emblemX, emblemY - 146);
  ctx.lineTo(emblemX, emblemY - 124);
  ctx.moveTo(emblemX, emblemY + 124);
  ctx.lineTo(emblemX, emblemY + 146);
  ctx.stroke();

  ctx.fillStyle = '#f5f5f7';
  ctx.font = '700 38px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NFC', emblemX, emblemY + 2);

  // Bottom monochrome credential footer
  ctx.textBaseline = 'alphabetic';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 1272);
  ctx.lineTo(width - 76, 1272);
  ctx.stroke();

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(config.organization, 76, 1344);

  ctx.fillStyle = '#d4d4d8';
  ctx.textAlign = 'right';
  ctx.fillText(config.clearanceCode, width - 76, 1344);

  applyCardstockGrain(ctx, width, height, 0.036);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(14, 14, width - 28, height - 28, 46);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates a subtle tileable micro-roughness texture so studio light glides
 * across the laminated cardstock face like real satin-matte PVC/ceramic stock.
 */
function createCardRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    let seed = 9187;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 48271) % 2147483647;
      const v = 188 + (seed % 34);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  return tex;
}

/**
 * Creates a realistic matte woven black fabric lanyard strap texture with
 * diagonal twill weave, subtle stitched selvedge edges, and understated silver print.
 */
function createStrapTexture(strapText: string): THREE.CanvasTexture {
  const width = 256;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Deep matte woven black nylon fabric base
  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal twill weave texture
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  for (let offset = -width; offset < height + width; offset += 8) {
    ctx.beginPath();
    ctx.moveTo(0, offset);
    ctx.lineTo(width, offset + width * 0.55);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.lineWidth = 2;
  for (let offset = -width; offset < height + width; offset += 8) {
    ctx.beginPath();
    ctx.moveTo(0, offset + 4);
    ctx.lineTo(width, offset + 4 - width * 0.55);
    ctx.stroke();
  }
  ctx.restore();

  // Subtle stitched selvedge edges (pure monochrome — zero blue stripes)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(16, height);
  ctx.moveTo(width - 16, 0);
  ctx.lineTo(width - 16, height);
  ctx.stroke();
  ctx.restore();

  // Understated woven silver typography along the center of the strap
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(212, 212, 216, 0.78)';
  ctx.font = '600 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(strapText.repeat(2), 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2.5);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Builds a lightweight neutral monochrome studio softbox environment map so
 * brushed gunmetal hardware and laminated card clearcoat reflect authentic studio light.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget | null {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#1c1d21');

    const panelGeo = new THREE.PlaneGeometry(6, 6);
    const overheadMat = new THREE.MeshBasicMaterial({ color: '#fffdf9', side: THREE.DoubleSide });
    const overhead = new THREE.Mesh(panelGeo, overheadMat);
    overhead.position.set(0, 5.5, 2);
    overhead.rotation.x = Math.PI / 2;
    envScene.add(overhead);

    const keySoftboxGeo = new THREE.PlaneGeometry(5, 7);
    const keySoftboxMat = new THREE.MeshBasicMaterial({ color: '#f5f4f0', side: THREE.DoubleSide });
    const keySoftbox = new THREE.Mesh(keySoftboxGeo, keySoftboxMat);
    keySoftbox.position.set(6, 2.5, 4);
    keySoftbox.lookAt(0, 0, 0);
    envScene.add(keySoftbox);

    const rimStripGeo = new THREE.PlaneGeometry(2.5, 8);
    const rimStripMat = new THREE.MeshBasicMaterial({ color: '#d4d4d8', side: THREE.DoubleSide });
    const rimStrip = new THREE.Mesh(rimStripGeo, rimStripMat);
    rimStrip.position.set(-6.5, 1.5, 1.5);
    rimStrip.lookAt(0, 0, 0);
    envScene.add(rimStrip);

    const envTarget = pmrem.fromScene(envScene, 0.045);

    panelGeo.dispose();
    overheadMat.dispose();
    keySoftboxGeo.dispose();
    keySoftboxMat.dispose();
    rimStripGeo.dispose();
    rimStripMat.dispose();
    pmrem.dispose();

    return envTarget;
  } catch {
    return null;
  }
}

/**
 * Interactive Three.js WebGL 3D Lanyard Badge adapter.
 * Delegates all spring-pendulum physics to an injected IPhysicsBadgeSolver (IoC).
 */
export class LanyardSceneAdapter implements ICanvasRenderer {
  private readonly options: LanyardSceneOptions;
  private container: HTMLElement | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private envTarget: THREE.WebGLRenderTarget | null = null;
  private badgeGroup: THREE.Group | null = null;
  private frontMaterial: THREE.MeshPhysicalMaterial | null = null;
  private strapMesh: THREE.Mesh | null = null;
  private strapMaterial: THREE.MeshStandardMaterial | null = null;
  private shadowMesh: THREE.Mesh | null = null;
  private disposableGeometries: THREE.BufferGeometry[] = [];
  private disposableMaterials: THREE.Material[] = [];
  private disposableTextures: THREE.Texture[] = [];

  private animationFrameId: number | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private paused = false;
  private isVisible = true;
  private disposed = false;
  private lastTimestamp = 0;

  private pointerDown = false;
  private activePointerId: number | null = null;
  private raycaster = new THREE.Raycaster();
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private dragOffset = new THREE.Vector3();
  private hitPoint = new THREE.Vector3();
  private ndc = new THREE.Vector2();

  // Anchored well above the top frustum edge so the strap seamlessly enters from the top viewport edge
  private readonly anchorPoint = new THREE.Vector3(0, 4.9, -0.04);
  private readonly badgeRestY = -0.42;
  private readonly clipLocalOffset = new THREE.Vector3(0, 1.85, 0);

  constructor(options: LanyardSceneOptions) {
    this.options = options;
  }

  mount(container: HTMLElement): void {
    this.disposed = false;
    this.container = container;
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 440);

    const scene = new THREE.Scene();
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(33, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 7.8);
    camera.lookAt(0, -0.22, 0);
    this.camera = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Systems Architect Lanyard Badge');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    this.renderer = renderer;

    // Neutral studio environment reflection map for brushed gunmetal & satin-matte clearcoat
    this.envTarget = createStudioEnvironment(renderer);
    if (this.envTarget) {
      scene.environment = this.envTarget.texture;
    }

    // Natural warm-neutral 3-point studio lighting (zero blue/cyan lights)
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#d6d3d1', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fffaf2', 1.72);
    keyLight.position.set(3.6, 5.4, 5.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#e4e4e7', 0.92);
    rimLight.position.set(-4.4, 2.4, 2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#f5f5f4', 0.48);
    fillLight.position.set(0.2, -2.2, 4.6);
    scene.add(fillLight);

    // Build Badge Assembly
    const badgeGroup = new THREE.Group();
    badgeGroup.position.set(0, this.badgeRestY, 0);
    scene.add(badgeGroup);
    this.badgeGroup = badgeGroup;

    // 1. Sleek Laminated Card Body with Subtle Dark Gunmetal Edge Bevel
    const cardWidth = 2.02;
    const cardHeight = 2.86;
    const cardRadius = 0.12;
    const cardDepth = 0.032;
    const bevelThickness = 0.012;

    const frameShape = createRoundedCardShape(cardWidth, cardHeight, cardRadius);
    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelThickness,
      bevelSize: 0.012,
      bevelSegments: 5,
    });
    frameGeo.center();
    this.disposableGeometries.push(frameGeo);

    const cardEdgeMat = new THREE.MeshStandardMaterial({
      color: '#202227',
      metalness: 0.45,
      roughness: 0.34,
    });
    this.disposableMaterials.push(cardEdgeMat);
    const frameMesh = new THREE.Mesh(frameGeo, cardEdgeMat);
    badgeGroup.add(frameMesh);

    // 2. Rounded Front & Back Photorealistic Cardstock Faces
    const faceGeo = createRoundedFaceGeometry(cardWidth - 0.016, cardHeight - 0.016, cardRadius - 0.008);
    this.disposableGeometries.push(faceGeo);

    const roughnessTex = createCardRoughnessTexture();
    this.disposableTextures.push(roughnessTex);

    const frontTexture = createFrontTexture(this.options.badgeConfig, null);
    const frontMaterial = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      roughnessMap: roughnessTex,
      roughness: 0.34,
      metalness: 0.03,
      clearcoat: 0.42,
      clearcoatRoughness: 0.24,
      reflectivity: 0.55,
    });
    this.frontMaterial = frontMaterial;

    const frontFace = new THREE.Mesh(faceGeo, frontMaterial);
    frontFace.position.z = cardDepth / 2 + bevelThickness + 0.002;
    badgeGroup.add(frontFace);

    const backTexture = createBackTexture(this.options.badgeConfig);
    this.disposableTextures.push(backTexture);
    const backMaterial = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      roughnessMap: roughnessTex,
      roughness: 0.44,
      metalness: 0.1,
      clearcoat: 0.25,
      clearcoatRoughness: 0.32,
    });
    this.disposableMaterials.push(backMaterial);

    const backFace = new THREE.Mesh(faceGeo, backMaterial);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -(cardDepth / 2 + bevelThickness + 0.002);
    badgeGroup.add(backFace);

    // Load real portrait photo asynchronously onto the full-bleed card front
    const portraitImg = new Image();
    portraitImg.crossOrigin = 'anonymous';
    portraitImg.onload = () => {
      if (this.disposed || !this.frontMaterial) return;
      const updatedTexture = createFrontTexture(this.options.badgeConfig, portraitImg);
      const oldMap = this.frontMaterial.map;
      this.frontMaterial.map = updatedTexture;
      this.frontMaterial.needsUpdate = true;
      oldMap?.dispose();
    };
    portraitImg.onerror = () => {
      // Retain graceful studio graphite fallback if the portrait cannot be loaded
    };
    portraitImg.src = this.options.portraitUrl;

    // 3. Brushed Gunmetal & Machined Steel Clasp, Split Ring & Swivel Hook Assembly
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: '#34373e',
      metalness: 0.88,
      roughness: 0.28,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: '#9ca3af',
      metalness: 0.92,
      roughness: 0.2,
    });
    this.disposableMaterials.push(gunmetalMat, steelMat);

    // Slot pinch bail gripping cleanly into the top die-cut punch slot (y = 1.29)
    const clipHousingGeo = new THREE.BoxGeometry(0.24, 0.28, 0.095);
    const clipHousing = new THREE.Mesh(clipHousingGeo, gunmetalMat);
    clipHousing.position.set(0, cardHeight / 2 - 0.04, 0);
    badgeGroup.add(clipHousing);

    const clipPinGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.11, 16);
    const clipPin = new THREE.Mesh(clipPinGeo, steelMat);
    clipPin.rotation.x = Math.PI / 2;
    clipPin.position.set(0, cardHeight / 2 - 0.14, 0);
    badgeGroup.add(clipPin);

    // Split key ring linking slot bail to swivel hook
    const splitRingGeo = new THREE.TorusGeometry(0.082, 0.016, 14, 28);
    const splitRing = new THREE.Mesh(splitRingGeo, steelMat);
    splitRing.position.set(0, cardHeight / 2 + 0.16, 0);
    splitRing.rotation.y = Math.PI / 2;
    badgeGroup.add(splitRing);

    // Swivel barrel & collar
    const swivelBarrelGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.16, 18);
    const swivelBarrel = new THREE.Mesh(swivelBarrelGeo, gunmetalMat);
    swivelBarrel.position.set(0, cardHeight / 2 + 0.29, 0);
    badgeGroup.add(swivelBarrel);

    const swivelCollarGeo = new THREE.TorusGeometry(0.052, 0.013, 12, 24);
    const swivelCollar = new THREE.Mesh(swivelCollarGeo, steelMat);
    swivelCollar.position.set(0, cardHeight / 2 + 0.33, 0);
    swivelCollar.rotation.x = Math.PI / 2;
    badgeGroup.add(swivelCollar);

    // Flat metal strap keeper loop securing the woven black lanyard fabric
    const keeperBarGeo = new THREE.BoxGeometry(0.32, 0.048, 0.048);
    const keeperBar = new THREE.Mesh(keeperBarGeo, gunmetalMat);
    keeperBar.position.set(0, cardHeight / 2 + 0.42, 0);
    badgeGroup.add(keeperBar);

    const keeperSideGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.095, 10);
    const keeperLeft = new THREE.Mesh(keeperSideGeo, gunmetalMat);
    keeperLeft.position.set(-0.125, cardHeight / 2 + 0.38, 0);
    keeperLeft.rotation.z = -0.34;
    badgeGroup.add(keeperLeft);

    const keeperRight = new THREE.Mesh(keeperSideGeo, gunmetalMat);
    keeperRight.position.set(0.125, cardHeight / 2 + 0.38, 0);
    keeperRight.rotation.z = 0.34;
    badgeGroup.add(keeperRight);

    this.disposableGeometries.push(
      clipHousingGeo,
      clipPinGeo,
      splitRingGeo,
      swivelBarrelGeo,
      swivelCollarGeo,
      keeperBarGeo,
      keeperSideGeo
    );

    // 4. Matte Woven Black Fabric Lanyard Strap
    const strapTex = createStrapTexture(this.options.badgeConfig.strapText);
    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTex,
      roughness: 0.88,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    this.strapMaterial = strapMat;

    const initialClipWorld = new THREE.Vector3(0, this.badgeRestY + this.clipLocalOffset.y, 0);
    const strapMesh = new THREE.Mesh(this.buildStrapGeometry(initialClipWorld, 0), strapMat);
    scene.add(strapMesh);
    this.strapMesh = strapMesh;

    // 5. Realistic Soft Neutral Floor Shadow Ellipse
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 122);
      grad.addColorStop(0, 'rgba(5, 5, 5, 0.16)');
      grad.addColorStop(0.5, 'rgba(5, 5, 5, 0.06)');
      grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    this.disposableTextures.push(shadowTex);

    const shadowGeo = new THREE.PlaneGeometry(3.0, 0.68);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    this.disposableGeometries.push(shadowGeo);
    this.disposableMaterials.push(shadowMat);

    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -2.26, -0.35);
    scene.add(shadowMesh);
    this.shadowMesh = shadowMesh;

    // Gentle entrance pendulum impulse
    this.options.physicsSolver.applyImpulse(1.35, -0.25);

    this.bindEvents(renderer.domElement, container);
    this.lastTimestamp = performance.now();
    this.animate(this.lastTimestamp);
  }

  private buildStrapGeometry(clipWorldPos: THREE.Vector3, badgeYaw: number): THREE.BufferGeometry {
    const mid = new THREE.Vector3()
      .addVectors(this.anchorPoint, clipWorldPos)
      .multiplyScalar(0.5);
    mid.x += (clipWorldPos.x - this.anchorPoint.x) * 0.16;
    mid.z -= 0.09;

    const curve = new THREE.CatmullRomCurve3([
      this.anchorPoint.clone(),
      mid,
      clipWorldPos.clone(),
    ]);

    const segments = 28;
    const halfWidth = 0.145;
    const points = curve.getPoints(segments);
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segments; i++) {
      const pt = points[i];
      const t = i / segments;
      // Map top of strap (i = 0) to v = 1 and bottom (i = segments) to v = 0 so canvas text is un-mirrored
      const v = 1 - t;
      // Smoothly propagate subtle twist from fixed top anchor down to the rotating clasp
      const twist = (clipWorldPos.x * 0.1 + badgeYaw * 0.45) * (t * t);
      const dx = Math.cos(twist) * halfWidth;
      const dz = Math.sin(twist) * halfWidth;

      positions.push(pt.x - dx, pt.y, pt.z - dz);
      positions.push(pt.x + dx, pt.y, pt.z + dz);

      uvs.push(0, v);
      uvs.push(1, v);

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        // Front-facing (+Z) winding order toward the camera
        indices.push(a, c, b, b, c, d);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  private updateNdc(event: PointerEvent, dom: HTMLCanvasElement): void {
    const rect = dom.getBoundingClientRect();
    this.ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handlePointerDown = (event: PointerEvent): void => {
    if (!this.renderer || !this.camera || !this.badgeGroup) return;
    const dom = this.renderer.domElement;
    this.updateNdc(event, dom);
    this.raycaster.setFromCamera(this.ndc, this.camera);

    const hits = this.raycaster.intersectObject(this.badgeGroup, true);
    if (hits.length === 0) {
      if (this.raycaster.ray.intersectPlane(this.dragPlane, this.hitPoint)) {
        const dx = this.hitPoint.x - this.badgeGroup.position.x;
        this.options.physicsSolver.applyImpulse(dx * 1.4, 0.25);
        this.options.audioService?.play('click');
      }
      return;
    }

    this.pointerDown = true;
    this.activePointerId = event.pointerId;
    dom.setPointerCapture(event.pointerId);
    dom.style.cursor = 'grabbing';

    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.hitPoint)) {
      this.dragOffset.set(
        this.badgeGroup.position.x - this.hitPoint.x,
        this.badgeGroup.position.y - this.hitPoint.y,
        0
      );
      this.options.physicsSolver.beginDrag(
        this.hitPoint.x + this.dragOffset.x,
        this.hitPoint.y + this.dragOffset.y - this.badgeRestY
      );
    }

    this.options.audioService?.play('grab');
    this.options.onDragStateChange?.(true);
  };

  private handlePointerMove = (event: PointerEvent): void => {
    if (!this.pointerDown || event.pointerId !== this.activePointerId || !this.renderer || !this.camera) {
      return;
    }
    this.updateNdc(event, this.renderer.domElement);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.hitPoint)) {
      this.options.physicsSolver.moveDrag(
        this.hitPoint.x + this.dragOffset.x,
        this.hitPoint.y + this.dragOffset.y - this.badgeRestY
      );
    }
  };

  private handlePointerUp = (event: PointerEvent): void => {
    if (!this.pointerDown || event.pointerId !== this.activePointerId || !this.renderer) return;
    this.pointerDown = false;
    this.activePointerId = null;
    try {
      this.renderer.domElement.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already be released
    }
    this.renderer.domElement.style.cursor = 'grab';
    this.options.physicsSolver.endDrag();
    this.options.audioService?.play('release');
    this.options.onDragStateChange?.(false);
  };

  private bindEvents(dom: HTMLCanvasElement, container: HTMLElement): void {
    dom.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        if (!this.container || !this.renderer || !this.camera) return;
        const w = Math.max(this.container.clientWidth, 280);
        const h = Math.max(this.container.clientHeight, 380);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      });
      this.resizeObserver.observe(container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          this.isVisible = entry ? entry.isIntersecting : true;
        },
        { threshold: 0.05 }
      );
      this.intersectionObserver.observe(container);
    }
  }

  private animate = (timestamp: number): void => {
    this.animationFrameId = window.requestAnimationFrame(this.animate);
    const dt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    if (this.paused || !this.isVisible || !this.renderer || !this.scene || !this.camera || !this.badgeGroup) {
      return;
    }

    const phys = this.options.physicsSolver.step(dt);

    this.badgeGroup.position.set(phys.x, this.badgeRestY + phys.y, 0);
    this.badgeGroup.rotation.set(phys.rotX, phys.rotY, phys.rotZ);
    this.badgeGroup.updateMatrixWorld();

    if (this.strapMesh) {
      const clipWorld = this.clipLocalOffset.clone().applyMatrix4(this.badgeGroup.matrixWorld);
      const nextGeo = this.buildStrapGeometry(clipWorld, phys.rotY);
      this.strapMesh.geometry.dispose();
      this.strapMesh.geometry = nextGeo;
    }

    if (this.shadowMesh) {
      this.shadowMesh.position.x = phys.x * 0.65;
      const scale = Math.max(0.62, 1 - Math.abs(phys.y) * 0.16);
      this.shadowMesh.scale.set(scale, scale, 1);
    }

    this.renderer.render(this.scene, this.camera);
  };

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  dispose(): void {
    this.disposed = true;
    if (this.animationFrameId !== null) {
      window.cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    this.intersectionObserver?.disconnect();
    this.resizeObserver?.disconnect();

    if (this.renderer) {
      const dom = this.renderer.domElement;
      dom.removeEventListener('pointerdown', this.handlePointerDown);
      window.removeEventListener('pointermove', this.handlePointerMove);
      window.removeEventListener('pointerup', this.handlePointerUp);
      window.removeEventListener('pointercancel', this.handlePointerUp);
      this.renderer.dispose();
      dom.remove();
    }

    this.envTarget?.dispose();
    this.strapMesh?.geometry.dispose();
    this.strapMaterial?.map?.dispose();
    this.strapMaterial?.dispose();
    this.frontMaterial?.map?.dispose();
    this.frontMaterial?.dispose();

    for (const geo of this.disposableGeometries) {
      geo.dispose();
    }
    for (const mat of this.disposableMaterials) {
      mat.dispose();
    }
    for (const tex of this.disposableTextures) {
      tex.dispose();
    }

    this.disposableGeometries = [];
    this.disposableMaterials = [];
    this.disposableTextures = [];
    this.envTarget = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.badgeGroup = null;
    this.container = null;
  }
}
