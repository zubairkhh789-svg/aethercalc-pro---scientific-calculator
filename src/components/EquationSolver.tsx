import React, { useState } from 'react';
import { FunctionSquare, Binary, Check, Copy, RefreshCw, Calculator } from 'lucide-react';

export const EquationSolver: React.FC = () => {
  const [subMode, setSubMode] = useState<'quadratic' | 'cubic' | 'system2' | 'matrix2'>('quadratic');

  // Quadratic coefficients: ax^2 + bx + c = 0
  const [quadA, setQuadA] = useState<string>('1');
  const [quadB, setQuadB] = useState<string>('-5');
  const [quadC, setQuadC] = useState<string>('6');

  // Cubic coefficients: ax^3 + bx^2 + cx + d = 0
  const [cubA, setCubA] = useState<string>('1');
  const [cubB, setCubB] = useState<string>('-6');
  const [cubC, setCubC] = useState<string>('11');
  const [cubD, setCubD] = useState<string>('-6');

  // System 2x2: a1 x + b1 y = c1 ; a2 x + b2 y = c2
  const [s2A1, setS2A1] = useState('2');
  const [s2B1, setS2B1] = useState('3');
  const [s2C1, setS2C1] = useState('8');
  const [s2A2, setS2A2] = useState('1');
  const [s2B2, setS2B2] = useState('-1');
  const [s2C2, setS2C2] = useState('1');

  // Matrix 2x2
  const [m11, setM11] = useState('4');
  const [m12, setM12] = useState('7');
  const [m21, setM21] = useState('2');
  const [m22, setM22] = useState('6');

  const [copied, setCopied] = useState(false);

  // Quadratic Solver Logic
  const solveQuadratic = () => {
    const a = parseFloat(quadA);
    const b = parseFloat(quadB);
    const c = parseFloat(quadC);

    if (isNaN(a) || isNaN(b) || isNaN(c)) return { error: 'Invalid numbers' };
    if (a === 0) return { error: 'a cannot be 0 for quadratic equation' };

    const disc = b * b - 4 * a * c;
    if (disc > 0) {
      const x1 = (-b + Math.sqrt(disc)) / (2 * a);
      const x2 = (-b - Math.sqrt(disc)) / (2 * a);
      return {
        discriminant: disc,
        x1: Number(x1.toFixed(6)).toString(),
        x2: Number(x2.toFixed(6)).toString(),
        type: 'Two Real Roots',
      };
    } else if (disc === 0) {
      const x = -b / (2 * a);
      return {
        discriminant: 0,
        x1: Number(x.toFixed(6)).toString(),
        x2: Number(x.toFixed(6)).toString(),
        type: 'One Double Real Root',
      };
    } else {
      const real = (-b / (2 * a)).toFixed(4);
      const imag = (Math.sqrt(-disc) / (2 * a)).toFixed(4);
      return {
        discriminant: disc,
        x1: `${real} + ${imag}i`,
        x2: `${real} - ${imag}i`,
        type: 'Two Complex Conjugate Roots',
      };
    }
  };

  // 2x2 System Solver Logic (Cramer's Rule)
  const solveSystem2 = () => {
    const a1 = parseFloat(s2A1), b1 = parseFloat(s2B1), c1 = parseFloat(s2C1);
    const a2 = parseFloat(s2A2), b2 = parseFloat(s2B2), c2 = parseFloat(s2C2);

    if ([a1, b1, c1, a2, b2, c2].some(isNaN)) return { error: 'Invalid input' };

    const D = a1 * b2 - a2 * b1;
    if (Math.abs(D) < 1e-12) {
      return { error: 'No unique solution (Determinant = 0)' };
    }

    const Dx = c1 * b2 - c2 * b1;
    const Dy = a1 * c2 - a2 * c1;

    const x = Dx / D;
    const y = Dy / D;

    return {
      x: Number(x.toFixed(6)).toString(),
      y: Number(y.toFixed(6)).toString(),
      det: D,
    };
  };

  // Matrix 2x2 Logic
  const solveMatrix2 = () => {
    const a = parseFloat(m11), b = parseFloat(m12);
    const c = parseFloat(m21), d = parseFloat(m22);

    if ([a, b, c, d].some(isNaN)) return { error: 'Invalid matrix elements' };

    const det = a * d - b * c;
    let inv: string | null = null;

    if (Math.abs(det) > 1e-12) {
      const i11 = (d / det).toFixed(4);
      const i12 = (-b / det).toFixed(4);
      const i21 = (-c / det).toFixed(4);
      const i22 = (a / det).toFixed(4);
      inv = `[ [${i11}, ${i12}], [${i21}, ${i22}] ]`;
    }

    return {
      det: det.toString(),
      trace: (a + d).toString(),
      transpose: `[ [${a}, ${c}], [${b}, ${d}] ]`,
      inverse: inv || 'Singular Matrix (No inverse)',
    };
  };

  const quadResult = solveQuadratic();
  const sys2Result = solveSystem2();
  const mat2Result = solveMatrix2();

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <FunctionSquare className="w-5 h-5 text-indigo-400" />
          <h2 className="font-bold text-base text-white">Equation & Matrix Solver Engine</h2>
        </div>
      </div>

      {/* Mode Sub-Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
        <button
          onClick={() => setSubMode('quadratic')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
            subMode === 'quadratic'
              ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          Quadratic (ax² + bx + c = 0)
        </button>
        <button
          onClick={() => setSubMode('system2')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
            subMode === 'system2'
              ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          2x2 Linear System
        </button>
        <button
          onClick={() => setSubMode('matrix2')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
            subMode === 'matrix2'
              ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          2x2 Matrix Operations
        </button>
      </div>

      {/* Quadratic Mode */}
      {subMode === 'quadratic' && (
        <div className="flex flex-col gap-4 bg-slate-900/60 p-4 rounded-2xl border border-white/10">
          <div className="text-xs text-cyan-300 font-mono">
            Standard Form: <strong className="text-white">a·x² + b·x + c = 0</strong>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-400">Coefficient a</label>
              <input
                type="number"
                value={quadA}
                onChange={(e) => setQuadA(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Coefficient b</label>
              <input
                type="number"
                value={quadB}
                onChange={(e) => setQuadB(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Coefficient c</label>
              <input
                type="number"
                value={quadC}
                onChange={(e) => setQuadC(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {quadResult.error ? (
            <div className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl">{quadResult.error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Root x₁</span>
                <span className="text-base font-mono font-bold text-cyan-300">{quadResult.x1}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Root x₂</span>
                <span className="text-base font-mono font-bold text-cyan-300">{quadResult.x2}</span>
              </div>
              <div className="sm:col-span-2 text-xs text-slate-400 border-t border-white/5 pt-2 mt-1">
                Discriminant (Δ) = {quadResult.discriminant} &bull; Classification: <strong className="text-amber-300">{quadResult.type}</strong>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2x2 System Mode */}
      {subMode === 'system2' && (
        <div className="flex flex-col gap-4 bg-slate-900/60 p-4 rounded-2xl border border-white/10">
          <div className="text-xs text-cyan-300 font-mono">
            System: <strong className="text-white">a₁x + b₁y = c₁</strong> and <strong className="text-white">a₂x + b₂y = c₂</strong>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              value={s2A1}
              onChange={(e) => setS2A1(e.target.value)}
              placeholder="a1"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-cyan-300"
            />
            <input
              type="number"
              value={s2B1}
              onChange={(e) => setS2B1(e.target.value)}
              placeholder="b1"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-cyan-300"
            />
            <input
              type="number"
              value={s2C1}
              onChange={(e) => setS2C1(e.target.value)}
              placeholder="c1"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-indigo-300"
            />

            <input
              type="number"
              value={s2A2}
              onChange={(e) => setS2A2(e.target.value)}
              placeholder="a2"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-cyan-300"
            />
            <input
              type="number"
              value={s2B2}
              onChange={(e) => setS2B2(e.target.value)}
              placeholder="b2"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-cyan-300"
            />
            <input
              type="number"
              value={s2C2}
              onChange={(e) => setS2C2(e.target.value)}
              placeholder="c2"
              className="bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono text-indigo-300"
            />
          </div>

          {sys2Result.error ? (
            <div className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl">{sys2Result.error}</div>
          ) : (
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30">
              <div>
                <span className="text-[10px] text-slate-400 block">x Solution</span>
                <span className="text-base font-mono font-bold text-cyan-300">{sys2Result.x}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">y Solution</span>
                <span className="text-base font-mono font-bold text-cyan-300">{sys2Result.y}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2x2 Matrix Operations */}
      {subMode === 'matrix2' && (
        <div className="flex flex-col gap-4 bg-slate-900/60 p-4 rounded-2xl border border-white/10">
          <div className="text-xs text-cyan-300 font-mono">2x2 Matrix Input</div>

          <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto">
            <input
              type="number"
              value={m11}
              onChange={(e) => setM11(e.target.value)}
              className="bg-slate-950 border border-white/10 rounded-xl p-2 text-center text-sm font-mono text-cyan-300"
            />
            <input
              type="number"
              value={m12}
              onChange={(e) => setM12(e.target.value)}
              className="bg-slate-950 border border-white/10 rounded-xl p-2 text-center text-sm font-mono text-cyan-300"
            />
            <input
              type="number"
              value={m21}
              onChange={(e) => setM21(e.target.value)}
              className="bg-slate-950 border border-white/10 rounded-xl p-2 text-center text-sm font-mono text-cyan-300"
            />
            <input
              type="number"
              value={m22}
              onChange={(e) => setM22(e.target.value)}
              className="bg-slate-950 border border-white/10 rounded-xl p-2 text-center text-sm font-mono text-cyan-300"
            />
          </div>

          <div className="flex flex-col gap-2 bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30 text-xs font-mono">
            <div>Determinant det(A): <strong className="text-cyan-300">{mat2Result.det}</strong></div>
            <div>Trace tr(A): <strong className="text-cyan-300">{mat2Result.trace}</strong></div>
            <div>Inverse Matrix A⁻¹: <strong className="text-indigo-300">{mat2Result.inverse}</strong></div>
            <div>Transpose Aᵀ: <strong className="text-amber-300">{mat2Result.transpose}</strong></div>
          </div>
        </div>
      )}
    </div>
  );
};
