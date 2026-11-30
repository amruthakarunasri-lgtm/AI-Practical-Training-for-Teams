import * as THREE from 'three';

export interface ProceduralTextureSet {
  floorGridTexture: THREE.CanvasTexture;
  brushedMetalRoughness: THREE.CanvasTexture;
  contactShadowTexture: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(
  maxAnisotropy: number,
): ProceduralTextureSet {
  // 1. Deep black studio floor grid texture (sRGB)
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 1024;
  floorCanvas.height = 1024;
  const fCtx = floorCanvas.getContext('2d')!;

  fCtx.fillStyle = '#030407';
  fCtx.fillRect(0, 0, 1024, 1024);

  const cx = 512;
  const cy = 512;

  const grad = fCtx.createRadialGradient(cx, cy, 40, cx, cy, 490);
  grad.addColorStop(0, 'rgba(20, 184, 166, 0.14)');
  grad.addColorStop(0.5, 'rgba(30, 41, 59, 0.22)');
  grad.addColorStop(1, 'rgba(3, 4, 7, 0.0)');
  fCtx.fillStyle = grad;
  fCtx.fillRect(0, 0, 1024, 1024);

  const radii = [95, 195, 310, 410, 485];
  radii.forEach((r, idx) => {
    fCtx.beginPath();
    fCtx.arc(cx, cy, r, 0, Math.PI * 2);
    fCtx.strokeStyle =
      idx === 2 ? 'rgba(45, 212, 191, 0.34)' : 'rgba(148, 163, 184, 0.18)';
    fCtx.lineWidth = idx === 2 ? 2 : 1.25;
    fCtx.stroke();
  });

  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2 - Math.PI / 2;
    fCtx.beginPath();
    fCtx.moveTo(cx + Math.cos(angle) * 95, cy + Math.sin(angle) * 95);
    fCtx.lineTo(cx + Math.cos(angle) * 410, cy + Math.sin(angle) * 410);
    fCtx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    fCtx.lineWidth = 1.25;
    fCtx.stroke();
  }

  for (let i = 0; i < 56; i++) {
    const angle = (i / 56) * Math.PI * 2;
    const inner = i % 8 === 0 ? 398 : 404;
    fCtx.beginPath();
    fCtx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    fCtx.lineTo(cx + Math.cos(angle) * 410, cy + Math.sin(angle) * 410);
    fCtx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
    fCtx.lineWidth = 1.25;
    fCtx.stroke();
  }

  const floorGridTexture = new THREE.CanvasTexture(floorCanvas);
  floorGridTexture.colorSpace = THREE.SRGBColorSpace;
  floorGridTexture.anisotropy = Math.min(maxAnisotropy, 8);

  // 2. Brushed metal micro-grain roughness map (linear data, NoColorSpace)
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = 256;
  metalCanvas.height = 256;
  const mCtx = metalCanvas.getContext('2d')!;
  mCtx.fillStyle = '#5a5a5a';
  mCtx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 75 + Math.floor(Math.sin(y * 0.7) * 16 + ((y * 37) % 28));
    mCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    mCtx.fillRect(0, y, 256, 1);
  }

  const brushedMetalRoughness = new THREE.CanvasTexture(metalCanvas);
  brushedMetalRoughness.wrapS = THREE.RepeatWrapping;
  brushedMetalRoughness.wrapT = THREE.RepeatWrapping;
  brushedMetalRoughness.repeat.set(2, 2);

  // 3. Soft radial contact shadow texture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d')!;
  const sGrad = sCtx.createRadialGradient(128, 128, 14, 128, 128, 122);
  sGrad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
  sGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.14)');
  sGrad.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 256, 256);

  const contactShadowTexture = new THREE.CanvasTexture(shadowCanvas);
  contactShadowTexture.colorSpace = THREE.SRGBColorSpace;

  return {
    floorGridTexture,
    brushedMetalRoughness,
    contactShadowTexture,
    dispose: () => {
      floorGridTexture.dispose();
      brushedMetalRoughness.dispose();
      contactShadowTexture.dispose();
    },
  };
}
