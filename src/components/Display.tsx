import React, { useState, useRef, useEffect } from 'react';
import { AngleUnit, DisplayNotation, MemoryState } from '../types';
import { Copy, Check, Info, Delete, Trash2, ArrowLeftRight } from 'lucide-react';
import { getParenthesesStatus } from '../utils/mathEvaluator';

interface DisplayProps {
  expression: string;
  resultPreview: string | null;
  error: string | null;
  angleUnit: AngleUnit;
  onToggleAngleUnit: () => void;
  notation: DisplayNotation;
  memory: MemoryState;
  onMemoryAction: (action: 'MC' | 'MR' | 'MS' | 'M+' | 'M-') => void;
  onCopyResult: (text: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  isEvaluated: boolean;
  onExpressionChange?: (newExpr: string) => void;
}

export const Display: React.FC<DisplayProps> = ({
  expression,
  resultPreview,
  error,
  angleUnit,
  onToggleAngleUnit,
  notation,
  memory,
  onMemoryAction,
  onCopyResult,
  onClear,
  onBackspace,
  isEvaluated,
}) => {
  const [copied, setCopied] = useState(false);
  const exprEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to end of long expressions
  useEffect(() => {
    exprEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [expression, resultPreview]);

  const handleCopy = (textToCopy: string) => {
    if (!textToCopy) return;
    onCopyResult(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const { openCount, closeCount, balanced } = getParenthesesStatus(expression);
  const unclosedParen = openCount - closeCount;

  return (
    <div className="w-full rounded-3xl bg-slate-950/80 border border-white/10 p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
      {/* Background ambient radial glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Status Header Bar */}
      <div className="flex items-center justify-between text-xs mb-3 z-10">
        <div className="flex items-center gap-2">
          {/* DEG / RAD Switcher Badge */}
          <button
            onClick={onToggleAngleUnit}
            title="Click to toggle Degree / Radian mode"
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30 transition-all active:scale-95 cursor-pointer"
          >
            <ArrowLeftRight className="w-3 h-3 text-cyan-400" />
            <span>{angleUnit}</span>
          </button>

          {/* Memory Stored Badge */}
          {memory.hasMemory && (
            <button
              onClick={() => onMemoryAction('MR')}
              title={`Memory Stored: ${memory.value}. Click to recall (MR)`}
              className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center gap-1 text-[11px] animate-pulse"
            >
              <span>M</span>
              <span className="opacity-80 text-[10px]">({memory.value})</span>
            </button>
          )}

          {/* Notation Indicator */}
          {notation !== 'AUTO' && (
            <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] uppercase font-mono">
              {notation}
            </span>
          )}

          {/* Unclosed Parentheses Warning */}
          {unclosedParen > 0 && (
            <span
              title={`${unclosedParen} open bracket(s) auto-matched on evaluate`}
              className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-mono"
            >
              ( {unclosedParen} open
            </span>
          )}
        </div>

        {/* Quick Copy & Clear buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleCopy(resultPreview || expression)}
            title="Copy current value"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-all flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied && <span className="text-[10px] text-emerald-400 font-medium">Copied</span>}
          </button>
        </div>
      </div>

      {/* Main Display Middle Area */}
      <div className="flex-1 flex flex-col justify-end text-right z-10 py-1">
        {/* Current Active Expression */}
        <div className="overflow-x-auto scrollbar-none whitespace-nowrap text-slate-300 font-mono text-lg sm:text-xl font-light tracking-wide min-h-[32px] flex items-center justify-end gap-1">
          {expression ? (
            <span className="inline-block break-all">
              {expression}
              {!isEvaluated && <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-0.5 animate-pulse align-middle" />}
            </span>
          ) : (
            <span className="text-slate-600 font-normal text-base">Enter calculation...</span>
          )}
          <div ref={exprEndRef} />
        </div>

        {/* Live Result Preview / Evaluated Output */}
        <div className="mt-2 min-h-[44px] flex items-center justify-end">
          {error ? (
            <div className="flex items-center gap-1.5 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-xl text-sm font-sans animate-fade-in">
              <Info className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : resultPreview !== null ? (
            <div
              onClick={() => handleCopy(resultPreview)}
              title="Click to copy result"
              className={`font-mono font-bold tracking-tight text-right cursor-pointer transition-all duration-200 hover:opacity-90 ${
                isEvaluated
                  ? 'text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-cyan-300 via-indigo-200 to-white bg-clip-text text-transparent'
                  : 'text-2xl sm:text-3xl text-cyan-400/80 font-normal'
              }`}
            >
              {isEvaluated ? resultPreview : `= ${resultPreview}`}
            </div>
          ) : (
            <div className="text-3xl sm:text-4xl font-mono text-slate-700">0</div>
          )}
        </div>
      </div>

      {/* Bottom Memory Quick Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-2 z-10 text-xs">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          <button
            onClick={() => onMemoryAction('MC')}
            disabled={!memory.hasMemory}
            className="px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent font-semibold transition-all"
          >
            MC
          </button>
          <button
            onClick={() => onMemoryAction('MR')}
            disabled={!memory.hasMemory}
            className="px-2 py-1 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent font-semibold transition-all"
          >
            MR
          </button>
          <button
            onClick={() => onMemoryAction('MS')}
            className="px-2 py-1 rounded-lg text-slate-400 hover:text-emerald-300 hover:bg-white/5 font-semibold transition-all"
          >
            MS
          </button>
          <button
            onClick={() => onMemoryAction('M+')}
            className="px-2 py-1 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-white/5 font-semibold transition-all"
          >
            M+
          </button>
          <button
            onClick={() => onMemoryAction('M-')}
            className="px-2 py-1 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-white/5 font-semibold transition-all"
          >
            M-
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onBackspace}
            title="Delete last character (Backspace)"
            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition-all active:scale-95"
          >
            <Delete className="w-4 h-4" />
          </button>
          <button
            onClick={onClear}
            title="Clear all entry (AC)"
            className="px-2.5 py-1 rounded-lg text-rose-400 hover:bg-rose-500/10 font-bold border border-rose-500/20 transition-all active:scale-95"
          >
            AC
          </button>
        </div>
      </div>
    </div>
  );
};
