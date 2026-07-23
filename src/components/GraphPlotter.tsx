import React, { useRef, useEffect, useState } from 'react';
import { Activity, ZoomIn, ZoomOut, RefreshCw, Sparkles, Play } from 'lucide-react';
import { AngleUnit } from '../types';
import * as math from 'mathjs';

interface GraphPlotterProps {
  initialExpression?: string;
  angleUnit: AngleUnit;
}

export const GraphPlotter: React.FC<GraphPlotterProps> = ({
  initialExpression = 'sin(x)',
  angleUnit,
}) => {
  const [funcExpr, setFuncExpr] = useState(initialExpression || 'sin(x)');
  const [activeFunc, setActiveFunc] = useState('sin(x)');
  const [zoom, setZoom] = useState(1);
  const [hoverCoord, setHoverCoord] = useState<{ x: number; y: number } | null>(null);
  const [plotError, setPlotError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Preset mathematical function formulas
  const presets = [
    { label: 'sin(x)', expr: 'sin(x)' },
    { label: 'cos(x)', expr: 'cos(x)' },
    { label: 'x² - 4', expr: 'x^2 - 4' },
    { label: 'x³ - 3x', expr: 'x^3 - 3*x' },
    { label: '1 / x', expr: '1 / x' },
    { label: 'eˣ', expr: 'exp(x)' },
  ];

  // Draw plot canvas on function or zoom change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI crisp canvas
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear background
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 30 * zoom; // pixels per unit

    // Draw Grid Lines
    ctx.strokeStyle = '#1e293b'; // slate-800
    ctx.lineWidth = 1;

    const xGridStep = scale;
    for (let x = centerX % xGridStep; x < width; x += xGridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const yGridStep = scale;
    for (let y = centerY % yGridStep; y < height; y += yGridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw X and Y Axes
    ctx.strokeStyle = '#475569'; // slate-600
    ctx.lineWidth = 2;

    // X axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Y axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Axis ticks and numbers
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';

    for (let xVal = -10; xVal <= 10; xVal += 2) {
      if (xVal === 0) continue;
      const px = centerX + xVal * scale;
      if (px >= 0 && px <= width) {
        ctx.fillText(`${xVal}`, px - 6, centerY + 14);
      }
    }

    for (let yVal = -10; yVal <= 10; yVal += 2) {
      if (yVal === 0) continue;
      const py = centerY - yVal * scale;
      if (py >= 0 && py <= height) {
        ctx.fillText(`${yVal}`, centerX + 6, py + 3);
      }
    }

    // Compile & Plot Function Curve
    try {
      let sanitized = activeFunc
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'pi')
        .replace(/3x/g, '3*x')
        .replace(/(\d)x/g, '$1*x');

      const compiled = math.compile(sanitized);

      ctx.strokeStyle = '#22d3ee'; // cyan-400
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      let isDrawing = false;
      setPlotError(null);

      const degToRad = (deg: number) => (deg * Math.PI) / 180;

      for (let px = 0; px <= width; px += 2) {
        const xMath = (px - centerX) / scale;

        try {
          const scope = {
            x: xMath,
            sin: (val: number) => Math.sin(angleUnit === 'DEG' ? degToRad(val) : val),
            cos: (val: number) => Math.cos(angleUnit === 'DEG' ? degToRad(val) : val),
            tan: (val: number) => Math.tan(angleUnit === 'DEG' ? degToRad(val) : val),
            exp: Math.exp,
            sqrt: Math.sqrt,
            abs: Math.abs,
            pi: Math.PI,
            e: Math.E,
          };

          const yMath = compiled.evaluate(scope);

          if (typeof yMath === 'number' && !isNaN(yMath) && isFinite(yMath)) {
            const py = centerY - yMath * scale;

            if (py >= -height && py <= height * 2) {
              if (!isDrawing) {
                ctx.moveTo(px, py);
                isDrawing = true;
              } else {
                ctx.lineTo(px, py);
              }
            } else {
              isDrawing = false;
            }
          } else {
            isDrawing = false;
          }
        } catch {
          isDrawing = false;
        }
      }

      ctx.stroke();
    } catch (e) {
      setPlotError('Invalid function expression for x');
    }
  }, [activeFunc, zoom, angleUnit]);

  // Handle Canvas Mouse Move to track coordinates
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const centerX = canvas.clientWidth / 2;
    const centerY = canvas.clientHeight / 2;
    const scale = 30 * zoom;

    const xVal = Number(((px - centerX) / scale).toFixed(2));
    const yVal = Number(((centerY - py) / scale).toFixed(2));

    setHoverCoord({ x: xVal, y: yVal });
  };

  return (
    <div className="w-full flex flex-col gap-3 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h2 className="font-bold text-base text-white">Interactive 2D Function Plotter</h2>
        </div>

        {/* Preset Selector Chips */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none max-w-full">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setFuncExpr(p.expr);
                setActiveFunc(p.expr);
              }}
              className="px-2.5 py-1 rounded-xl bg-slate-800/60 hover:bg-slate-700/80 text-cyan-300 font-mono text-xs border border-white/5 transition-all shrink-0"
            >
              f(x) = {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Function Input Bar */}
      <div className="flex items-center gap-2">
        <div className="flex-1 relative">
          <span className="absolute left-3.5 top-2.5 font-mono text-xs font-bold text-cyan-400">f(x) =</span>
          <input
            type="text"
            value={funcExpr}
            onChange={(e) => setFuncExpr(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setActiveFunc(funcExpr);
            }}
            placeholder="e.g. sin(x), x^2 - 4, exp(x)"
            className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-16 pr-4 py-2 text-sm font-mono text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <button
          onClick={() => setActiveFunc(funcExpr)}
          className="px-4 py-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition-all shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-slate-950" />
          <span>Plot</span>
        </button>
      </div>

      {/* Plot Canvas */}
      <div className="relative w-full h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-slate-950">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverCoord(null)}
          className="w-full h-full cursor-crosshair"
        />

        {/* Zoom & Overlay HUD Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setZoom((z) => Math.min(z * 1.3, 5))}
            title="Zoom In"
            className="p-1.5 text-slate-300 hover:text-cyan-300 hover:bg-white/10 rounded-lg transition-all"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z / 1.3, 0.2))}
            title="Zoom Out"
            className="p-1.5 text-slate-300 hover:text-cyan-300 hover:bg-white/10 rounded-lg transition-all"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(1)}
            title="Reset Zoom"
            className="p-1.5 text-slate-300 hover:text-amber-400 hover:bg-white/10 rounded-lg transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Hover Coordinate Inspector */}
        {hoverCoord && (
          <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-lg">
            X: {hoverCoord.x} , Y: {hoverCoord.y}
          </div>
        )}

        {plotError && (
          <div className="absolute top-3 left-3 bg-rose-500/20 backdrop-blur-md px-3 py-1.5 rounded-xl border border-rose-500/40 text-xs text-rose-300 font-sans">
            {plotError}
          </div>
        )}
      </div>
    </div>
  );
};
