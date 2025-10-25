import { useEffect, useRef, useState } from 'react';
import { PointerType, DrawPath } from '../types/pointer';
import { renderPointer } from '../utils/pointerRenderers';

interface PointerOverlayProps {
  isActive: boolean;
  pointerType: PointerType;
  size: number;
  opacity: number;
  drawingEnabled: boolean;
  onPathsChange?: (paths: DrawPath[]) => void;
}

export function PointerOverlay({
  isActive,
  pointerType,
  size,
  opacity,
  drawingEnabled,
  onPathsChange,
}: PointerOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [paths, setPaths] = useState<DrawPath[]>([]);
  const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    if (window.electron) {
      window.electron.setClickThrough(!isActive || !drawingEnabled);
      window.electron.notifyOverlayActive(isActive);
    }
  }, [isActive, drawingEnabled]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      if (isDrawing && drawingEnabled) {
        setCurrentPath((prev) => [...prev, { x: e.clientX, y: e.clientY }]);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (drawingEnabled && isActive) {
        setIsDrawing(true);
        setCurrentPath([{ x: e.clientX, y: e.clientY }]);
      }
    };

    const handleMouseUp = () => {
      if (isDrawing && currentPath.length > 1) {
        const newPath: DrawPath = {
          id: crypto.randomUUID(),
          points: currentPath,
          color: '#ff0000',
          width: 3,
        };
        const updatedPaths = [...paths, newPath];
        setPaths(updatedPaths);
        onPathsChange?.(updatedPaths);
      }
      setIsDrawing(false);
      setCurrentPath([]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDrawing, currentPath, drawingEnabled, isActive, paths, onPathsChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActive) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    paths.forEach((path) => {
      ctx.strokeStyle = path.color;
      ctx.lineWidth = path.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      path.points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    });

    if (currentPath.length > 1) {
      ctx.strokeStyle = '#ff0000';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      currentPath.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    }

    renderPointer(ctx, pointerType, mousePos, size, opacity / 100);
  }, [mousePos, isActive, pointerType, size, opacity, paths, currentPath]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (paths.length > 0) {
          const updatedPaths = paths.slice(0, -1);
          setPaths(updatedPaths);
          onPathsChange?.(updatedPaths);
        }
      }
    };

    if (isActive) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive, paths, onPathsChange]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ cursor: 'none' }}
    />
  );
}
