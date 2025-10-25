import { PointerType } from '../types/pointer';

export function renderPointer(
  ctx: CanvasRenderingContext2D,
  type: PointerType,
  pos: { x: number; y: number },
  size: number,
  opacity: number
) {
  ctx.save();
  ctx.globalAlpha = opacity;

  switch (type) {
    case 'spotlight':
      renderSpotlight(ctx, pos, size);
      break;
    case 'spotlight_row':
      renderSpotlightRow(ctx, pos, size);
      break;
    case 'spotlight_column':
      renderSpotlightColumn(ctx, pos, size);
      break;
    case 'green_laser':
      renderLaser(ctx, pos, size, '#00ff00');
      break;
    case 'red_laser':
      renderLaser(ctx, pos, size, '#ff0000');
      break;
    case 'pointer_rod':
      renderPointerRod(ctx, pos, size);
      break;
    case 'hand_pointer':
      renderHandPointer(ctx, pos, size);
      break;
    case 'loupe':
      renderLoupe(ctx, pos, size);
      break;
    case 'blur_spot':
      renderBlurSpot(ctx, pos, size);
      break;
    case 'blur_row':
      renderBlurRow(ctx, pos, size);
      break;
    case 'blur_column':
      renderBlurColumn(ctx, pos, size);
      break;
    case 'cross':
      renderCross(ctx, pos, size);
      break;
    case 'highlight_row':
      renderHighlightRow(ctx, pos, size);
      break;
    case 'highlight_column':
      renderHighlightColumn(ctx, pos, size);
      break;
    case 'focus_line':
      renderFocusLine(ctx, pos, size);
      break;
    case 'cat':
      renderCat(ctx, pos, size);
      break;
    case 'mitsudomoe':
      renderMitsudomoe(ctx, pos, size);
      break;
    case 'gun_sight':
      renderGunSight(ctx, pos, size);
      break;
    case 'barrier':
      renderBarrier(ctx, pos, size);
      break;
  }

  ctx.restore();
}

function renderSpotlight(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const overlayOpacity = ctx.globalAlpha * 0.7;
  ctx.fillStyle = `rgba(0, 0, 0, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.globalCompositeOperation = 'destination-out';
  const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.8)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

function renderSpotlightRow(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const overlayOpacity = ctx.globalAlpha * 0.7;
  ctx.fillStyle = `rgba(0, 0, 0, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.globalCompositeOperation = 'destination-out';
  const gradient = ctx.createLinearGradient(0, pos.y - size / 2, 0, pos.y + size / 2);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
  gradient.addColorStop(0.2, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(0.8, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, pos.y - size / 2, ctx.canvas.width, size);
  ctx.globalCompositeOperation = 'source-over';
}

function renderSpotlightColumn(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const overlayOpacity = ctx.globalAlpha * 0.7;
  ctx.fillStyle = `rgba(0, 0, 0, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  ctx.globalCompositeOperation = 'destination-out';
  const gradient = ctx.createLinearGradient(pos.x - size / 2, 0, pos.x + size / 2, 0);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
  gradient.addColorStop(0.2, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(0.8, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(pos.x - size / 2, 0, size, ctx.canvas.height);
  ctx.globalCompositeOperation = 'source-over';
}

function renderLaser(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number, color: string) {
  const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size / 3);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.5, color + '80');
  gradient.addColorStop(1, color + '00');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 4, 0, Math.PI * 2);
  ctx.stroke();
}

function renderPointerRod(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const rodLength = size * 1.5;
  const rodWidth = size / 15;

  ctx.strokeStyle = '#8B4513';
  ctx.lineWidth = rodWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pos.x - rodLength * 0.7, pos.y + rodLength * 0.7);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();

  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y - size / 6);
  ctx.lineTo(pos.x - size / 8, pos.y + size / 8);
  ctx.lineTo(pos.x + size / 8, pos.y + size / 8);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#FFA500';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function renderHandPointer(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.fillStyle = '#FFE4B5';
  ctx.strokeStyle = '#8B4513';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const fingerLength = size / 3;
  ctx.fillStyle = '#FFE4B5';
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
  ctx.lineTo(pos.x + fingerLength * 0.3, pos.y - fingerLength * 0.3);
  ctx.lineTo(pos.x + fingerLength, pos.y);
  ctx.lineTo(pos.x + fingerLength * 0.3, pos.y + fingerLength * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function renderLoupe(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(173, 216, 230, 0.3)';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 2 - 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#666';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y - size / 2);
  ctx.lineTo(pos.x, pos.y + size / 2);
  ctx.moveTo(pos.x - size / 2, pos.y);
  ctx.lineTo(pos.x + size / 2, pos.y);
  ctx.stroke();

  const handleLength = size / 3;
  const handleAngle = Math.PI / 4;
  const handleX = pos.x + (size / 2) * Math.cos(handleAngle);
  const handleY = pos.y + (size / 2) * Math.sin(handleAngle);
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(handleX, handleY);
  ctx.lineTo(handleX + handleLength * Math.cos(handleAngle), handleY + handleLength * Math.sin(handleAngle));
  ctx.stroke();
}

function renderBlurSpot(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.filter = 'blur(10px)';
  const overlayOpacity = ctx.globalAlpha * 0.5;
  ctx.fillStyle = `rgba(128, 128, 128, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.filter = 'none';

  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0, 0, 0, 1)';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

function renderBlurRow(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.filter = 'blur(10px)';
  const overlayOpacity = ctx.globalAlpha * 0.5;
  ctx.fillStyle = `rgba(128, 128, 128, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.filter = 'none';

  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0, 0, 0, 1)';
  ctx.fillRect(0, pos.y - size / 2, ctx.canvas.width, size);
  ctx.globalCompositeOperation = 'source-over';
}

function renderBlurColumn(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.filter = 'blur(10px)';
  const overlayOpacity = ctx.globalAlpha * 0.5;
  ctx.fillStyle = `rgba(128, 128, 128, ${overlayOpacity})`;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.filter = 'none';

  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0, 0, 0, 1)';
  ctx.fillRect(pos.x - size / 2, 0, size, ctx.canvas.height);
  ctx.globalCompositeOperation = 'source-over';
}

function renderCross(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.strokeStyle = '#ff0000';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, pos.y);
  ctx.lineTo(ctx.canvas.width, pos.y);
  ctx.moveTo(pos.x, 0);
  ctx.lineTo(pos.x, ctx.canvas.height);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 4, 0, Math.PI * 2);
  ctx.stroke();
}

function renderHighlightRow(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const fillOpacity = ctx.globalAlpha * 0.3;
  const strokeOpacity = ctx.globalAlpha * 0.6;
  ctx.fillStyle = `rgba(255, 255, 0, ${fillOpacity})`;
  ctx.fillRect(0, pos.y - size / 2, ctx.canvas.width, size);

  ctx.strokeStyle = `rgba(255, 255, 0, ${strokeOpacity})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, pos.y - size / 2);
  ctx.lineTo(ctx.canvas.width, pos.y - size / 2);
  ctx.moveTo(0, pos.y + size / 2);
  ctx.lineTo(ctx.canvas.width, pos.y + size / 2);
  ctx.stroke();
}

function renderHighlightColumn(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const fillOpacity = ctx.globalAlpha * 0.3;
  const strokeOpacity = ctx.globalAlpha * 0.6;
  ctx.fillStyle = `rgba(255, 255, 0, ${fillOpacity})`;
  ctx.fillRect(pos.x - size / 2, 0, size, ctx.canvas.height);

  ctx.strokeStyle = `rgba(255, 255, 0, ${strokeOpacity})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pos.x - size / 2, 0);
  ctx.lineTo(pos.x - size / 2, ctx.canvas.height);
  ctx.moveTo(pos.x + size / 2, 0);
  ctx.lineTo(pos.x + size / 2, ctx.canvas.height);
  ctx.stroke();
}

function renderFocusLine(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const lineOpacity = ctx.globalAlpha * 0.8;
  ctx.strokeStyle = `rgba(0, 150, 255, ${lineOpacity})`;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 5]);
  ctx.beginPath();
  ctx.moveTo(0, pos.y);
  ctx.lineTo(ctx.canvas.width, pos.y);
  ctx.stroke();

  ctx.strokeStyle = `rgba(255, 150, 0, ${lineOpacity})`;
  ctx.beginPath();
  ctx.moveTo(pos.x, 0);
  ctx.lineTo(pos.x, ctx.canvas.height);
  ctx.stroke();
  ctx.setLineDash([]);

  const dotOpacity = ctx.globalAlpha * 0.9;
  ctx.fillStyle = `rgba(255, 255, 255, ${dotOpacity})`;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 8, 0, Math.PI * 2);
  ctx.fill();
}

function renderCat(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.fillStyle = '#FFA500';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFA500';
  ctx.beginPath();
  ctx.moveTo(pos.x - size / 4, pos.y - size / 3);
  ctx.lineTo(pos.x - size / 3, pos.y - size / 1.5);
  ctx.lineTo(pos.x - size / 6, pos.y - size / 4);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(pos.x + size / 4, pos.y - size / 3);
  ctx.lineTo(pos.x + size / 3, pos.y - size / 1.5);
  ctx.lineTo(pos.x + size / 6, pos.y - size / 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(pos.x - size / 8, pos.y - size / 12, size / 20, 0, Math.PI * 2);
  ctx.arc(pos.x + size / 8, pos.y - size / 12, size / 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pos.x, pos.y + size / 12, size / 12, 0, Math.PI);
  ctx.stroke();
}

function renderMitsudomoe(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const radius = size / 2;

  for (let i = 0; i < 3; i++) {
    const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    ctx.fillStyle = i === 0 ? '#ff0000' : i === 1 ? '#00ff00' : '#0000ff';
    ctx.beginPath();
    ctx.arc(pos.x + Math.cos(angle) * radius / 3, pos.y + Math.sin(angle) * radius / 3, radius / 3, angle, angle + (2 * Math.PI) / 3);
    ctx.arc(pos.x, pos.y, radius, angle + (2 * Math.PI) / 3, angle + (4 * Math.PI) / 3, true);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, radius / 4, 0, Math.PI * 2);
  ctx.fill();
}

function renderGunSight(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  ctx.strokeStyle = '#00ff00';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(pos.x, pos.y, size / 4, 0, Math.PI * 2);
  ctx.stroke();

  const lineLength = size / 6;
  ctx.beginPath();
  ctx.moveTo(pos.x - size / 2 - lineLength, pos.y);
  ctx.lineTo(pos.x - size / 2, pos.y);
  ctx.moveTo(pos.x + size / 2, pos.y);
  ctx.lineTo(pos.x + size / 2 + lineLength, pos.y);
  ctx.moveTo(pos.x, pos.y - size / 2 - lineLength);
  ctx.lineTo(pos.x, pos.y - size / 2);
  ctx.moveTo(pos.x, pos.y + size / 2);
  ctx.lineTo(pos.x, pos.y + size / 2 + lineLength);
  ctx.stroke();

  ctx.fillStyle = '#00ff00';
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, 3, 0, Math.PI * 2);
  ctx.fill();
}

function renderBarrier(ctx: CanvasRenderingContext2D, pos: { x: number; y: number }, size: number) {
  const sides = 6;
  const radius = size / 2;

  ctx.strokeStyle = '#ff00ff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= sides; i++) {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = pos.x + Math.cos(angle) * radius;
    const y = pos.y + Math.sin(angle) * radius;
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  const barrierFillOpacity = ctx.globalAlpha * 0.2;
  ctx.fillStyle = `rgba(255, 0, 255, ${barrierFillOpacity})`;
  ctx.fill();

  for (let i = 0; i < sides; i++) {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = pos.x + Math.cos(angle) * radius;
    const y = pos.y + Math.sin(angle) * radius;
    ctx.fillStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}
