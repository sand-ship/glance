import { useEffect, useRef, useState } from 'react';
import { Pencil, Eraser, Circle, Square, Minus, Undo, Trash2, X } from 'lucide-react';

interface CanvasProps {
  isActive: boolean;
  onClose: () => void;
  backgroundColor: string;
  drawingColor: string;
  toolbarPosition: 'top' | 'bottom' | 'left' | 'right';
}

type Tool = 'pen' | 'eraser' | 'line' | 'circle' | 'rectangle';

interface DrawAction {
  tool: Tool;
  color: string;
  width: number;
  points?: { x: number; y: number }[];
  startPoint?: { x: number; y: number };
  endPoint?: { x: number; y: number };
}

export function Canvas({
  isActive,
  onClose,
  backgroundColor,
  drawingColor,
  toolbarPosition,
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>('pen');
  const [isDrawing, setIsDrawing] = useState(false);
  const [actions, setActions] = useState<DrawAction[]>([]);
  const [currentAction, setCurrentAction] = useState<DrawAction | null>(null);
  const [lineWidth, setLineWidth] = useState(3);

  useEffect(() => {
    if (window.electron && isActive) {
      window.electron.setClickThrough(false);
    } else if (window.electron && !isActive) {
      window.electron.setClickThrough(true);
    }
  }, [isActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    redrawCanvas();
  }, [actions, backgroundColor]);

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (backgroundColor !== 'transparent') {
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    actions.forEach((action) => {
      drawAction(ctx, action);
    });

    if (currentAction) {
      drawAction(ctx, currentAction);
    }
  };

  const drawAction = (ctx: CanvasRenderingContext2D, action: DrawAction) => {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (action.tool === 'pen' || action.tool === 'eraser') {
      if (!action.points || action.points.length < 2) return;

      ctx.strokeStyle = action.tool === 'eraser' ? backgroundColor : action.color;
      ctx.lineWidth = action.width;
      ctx.globalCompositeOperation = action.tool === 'eraser' ? 'destination-out' : 'source-over';

      ctx.beginPath();
      ctx.moveTo(action.points[0].x, action.points[0].y);
      action.points.forEach((point) => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();

      ctx.globalCompositeOperation = 'source-over';
    } else if (action.startPoint && action.endPoint) {
      ctx.strokeStyle = action.color;
      ctx.lineWidth = action.width;

      if (action.tool === 'line') {
        ctx.beginPath();
        ctx.moveTo(action.startPoint.x, action.startPoint.y);
        ctx.lineTo(action.endPoint.x, action.endPoint.y);
        ctx.stroke();
      } else if (action.tool === 'circle') {
        const radius = Math.sqrt(
          Math.pow(action.endPoint.x - action.startPoint.x, 2) +
          Math.pow(action.endPoint.y - action.startPoint.y, 2)
        );
        ctx.beginPath();
        ctx.arc(action.startPoint.x, action.startPoint.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (action.tool === 'rectangle') {
        const width = action.endPoint.x - action.startPoint.x;
        const height = action.endPoint.y - action.startPoint.y;
        ctx.strokeRect(action.startPoint.x, action.startPoint.y, width, height);
      }
    }
  };

  useEffect(() => {
    if (!isActive) return;

    const handleMouseDown = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDrawing(true);
      const point = { x: e.clientX, y: e.clientY };

      if (tool === 'pen' || tool === 'eraser') {
        setCurrentAction({
          tool,
          color: drawingColor,
          width: lineWidth,
          points: [point],
        });
      } else {
        setCurrentAction({
          tool,
          color: drawingColor,
          width: lineWidth,
          startPoint: point,
          endPoint: point,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing || !currentAction) return;

      e.preventDefault();
      const point = { x: e.clientX, y: e.clientY };

      if (tool === 'pen' || tool === 'eraser') {
        setCurrentAction({
          ...currentAction,
          points: [...(currentAction.points || []), point],
        });
      } else {
        setCurrentAction({
          ...currentAction,
          endPoint: point,
        });
      }

      redrawCanvas();
    };

    const handleMouseUp = (e: MouseEvent) => {
      e.preventDefault();
      if (isDrawing && currentAction) {
        setActions([...actions, currentAction]);
        setCurrentAction(null);
      }
      setIsDrawing(false);
    };

    window.addEventListener('mousedown', handleMouseDown, { capture: true });
    window.addEventListener('mousemove', handleMouseMove, { capture: true });
    window.addEventListener('mouseup', handleMouseUp, { capture: true });

    return () => {
      window.removeEventListener('mousedown', handleMouseDown, { capture: true });
      window.removeEventListener('mousemove', handleMouseMove, { capture: true });
      window.removeEventListener('mouseup', handleMouseUp, { capture: true });
    };
  }, [isActive, isDrawing, tool, drawingColor, lineWidth, currentAction, actions]);

  useEffect(() => {
    redrawCanvas();
  }, [currentAction]);

  const handleUndo = () => {
    if (actions.length > 0) {
      setActions(actions.slice(0, -1));
    }
  };

  const handleClear = () => {
    setActions([]);
    setCurrentAction(null);
  };

  if (!isActive) return null;

  const toolbarClasses = {
    top: 'top-4 left-1/2 -translate-x-1/2 flex-row',
    bottom: 'bottom-4 left-1/2 -translate-x-1/2 flex-row',
    left: 'left-4 top-1/2 -translate-y-1/2 flex-col',
    right: 'right-4 top-1/2 -translate-y-1/2 flex-col',
  };

  return (
    <div className="fixed inset-0 z-[9998] pointer-events-none select-none">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-auto select-none" />

      <div
        className={`fixed flex gap-2 ${toolbarClasses[toolbarPosition]} bg-gray-900/90 backdrop-blur-sm p-3 rounded-xl shadow-2xl border border-gray-700 pointer-events-auto`}
      >
        <button
          onClick={() => setTool('pen')}
          className={`p-3 rounded-lg transition-all ${
            tool === 'pen'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
          title="Pen"
        >
          <Pencil size={20} />
        </button>

        <button
          onClick={() => setTool('eraser')}
          className={`p-3 rounded-lg transition-all ${
            tool === 'eraser'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
          title="Eraser"
        >
          <Eraser size={20} />
        </button>

        <button
          onClick={() => setTool('line')}
          className={`p-3 rounded-lg transition-all ${
            tool === 'line'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
          title="Line"
        >
          <Minus size={20} />
        </button>

        <button
          onClick={() => setTool('circle')}
          className={`p-3 rounded-lg transition-all ${
            tool === 'circle'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
          title="Circle"
        >
          <Circle size={20} />
        </button>

        <button
          onClick={() => setTool('rectangle')}
          className={`p-3 rounded-lg transition-all ${
            tool === 'rectangle'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
          title="Rectangle"
        >
          <Square size={20} />
        </button>

        <div className="w-px bg-gray-700 mx-1" />

        <button
          onClick={handleUndo}
          className="p-3 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-all"
          title="Undo"
        >
          <Undo size={20} />
        </button>

        <button
          onClick={handleClear}
          className="p-3 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 transition-all"
          title="Clear All"
        >
          <Trash2 size={20} />
        </button>

        <div className="w-px bg-gray-700 mx-1" />

        <button
          onClick={onClose}
          className="p-3 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-all"
          title="Close"
        >
          <X size={20} />
        </button>
      </div>

      <div className="fixed top-4 right-4 bg-gray-900/90 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-gray-700 pointer-events-auto">
        <label className="block text-white text-sm font-medium mb-2">Line Width</label>
        <input
          type="range"
          min="1"
          max="20"
          value={lineWidth}
          onChange={(e) => setLineWidth(Number(e.target.value))}
          className="w-32"
        />
        <div className="text-center text-white text-sm mt-1">{lineWidth}px</div>
      </div>
    </div>
  );
}
