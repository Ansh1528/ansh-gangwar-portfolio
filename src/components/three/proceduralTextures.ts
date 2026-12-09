import * as THREE from 'three';

export function createParticleGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(56, 189, 248, 0.85)');
    gradient.addColorStop(0.65, 'rgba(139, 92, 246, 0.25)');
    gradient.addColorStop(1, 'rgba(5, 8, 22, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function createSymbolBadgeTexture(
  label: string,
  sublabel: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 320, 140);

    // Rounded glass background
    const r = 24;
    ctx.beginPath();
    ctx.moveTo(r, 8);
    ctx.lineTo(312 - r, 8);
    ctx.quadraticCurveTo(312, 8, 312, 8 + r);
    ctx.lineTo(312, 132 - r);
    ctx.quadraticCurveTo(312, 132, 312 - r, 132);
    ctx.lineTo(r, 132);
    ctx.quadraticCurveTo(8, 132, 8, 132 - r);
    ctx.lineTo(8, 8 + r);
    ctx.quadraticCurveTo(8, 8, r, 8);
    ctx.closePath();

    ctx.fillStyle = 'rgba(11, 17, 32, 0.88)';
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.strokeStyle = accentHex;
    ctx.stroke();

    // Accent dot
    ctx.beginPath();
    ctx.arc(38, 44, 7, 0, Math.PI * 2);
    ctx.fillStyle = accentHex;
    ctx.fill();

    // Main symbol text
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 42px "Space Grotesk", "Inter", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 58, 50);

    // Monospace sublabel
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText(sublabel, 34, 98);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createDashboardPanelTexture(title: string, bars: number[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 260;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 420, 260);

    ctx.fillStyle = 'rgba(11, 17, 32, 0.78)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.roundRect(6, 6, 408, 248, 22);
    ctx.fill();
    ctx.stroke();

    // Header dots
    const dotColors = ['#38BDF8', '#22D3EE', '#8B5CF6'];
    dotColors.forEach((c, idx) => {
      ctx.beginPath();
      ctx.arc(32 + idx * 18, 34, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    // Title
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(title, 96, 41);

    // Subtle divider
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(24, 58);
    ctx.lineTo(396, 58);
    ctx.stroke();

    // Mini bars
    const startX = 36;
    const baseY = 220;
    const width = 34;
    const gap = 16;

    bars.forEach((ratio, idx) => {
      const barHeight = Math.max(24, ratio * 120);
      const x = startX + idx * (width + gap);
      const y = baseY - barHeight;

      const grad = ctx.createLinearGradient(x, y, x, baseY);
      grad.addColorStop(0, idx % 2 === 0 ? '#38BDF8' : '#8B5CF6');
      grad.addColorStop(1, 'rgba(34, 211, 238, 0.18)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, width, barHeight, 6);
      ctx.fill();
    });

    // Trend line overlay
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 3;
    ctx.beginPath();
    bars.forEach((ratio, idx) => {
      const x = startX + idx * (width + gap) + width / 2;
      const y = baseY - Math.max(24, ratio * 120) - 16;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createOrbitPillTexture(short: string, name: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 256, 112);

    ctx.fillStyle = 'rgba(11, 17, 32, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(6, 6, 244, 100, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.font = 'bold 28px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(short, 128, 46);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 22px "Space Grotesk", sans-serif';
    ctx.fillText(name, 128, 82);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
