import React, { useState } from 'react';
import { KeyButton } from './KeyButton';
import { AngleUnit } from '../types';
import { Sparkles, RotateCcw, HelpCircle } from 'lucide-react';

interface KeypadProps {
  onInsert: (value: string) => void;
  onClear: () => void;
  onClearEntry: () => void;
  onBackspace: () => void;
  onEvaluate: () => void;
  angleUnit: AngleUnit;
  onToggleAngleUnit: () => void;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

export const Keypad: React.FC<KeypadProps> = ({
  onInsert,
  onClear,
  onClearEntry,
  onBackspace,
  onEvaluate,
  angleUnit,
  onToggleAngleUnit,
  soundEnabled,
  vibrationEnabled,
}) => {
  // 2nd / Shift function toggle
  const [isShiftActive, setIsShiftActive] = useState(false);
  // Keypad view mode (Expanded vs Compact)
  const [activeCategory, setActiveCategory] = useState<'all' | 'scientific' | 'trig' | 'constants'>('all');

  const toggleShift = () => setIsShiftActive((prev) => !prev);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Function Category Sub-Navigation Bar */}
      <div className="flex items-center justify-between gap-2 bg-slate-950/60 p-1.5 rounded-2xl border border-white/10 text-xs">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1 rounded-xl font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Pad
          </button>
          <button
            onClick={() => setActiveCategory('scientific')}
            className={`px-3 py-1 rounded-xl font-medium transition-all ${
              activeCategory === 'scientific'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Functions
          </button>
          <button
            onClick={() => setActiveCategory('trig')}
            className={`px-3 py-1 rounded-xl font-medium transition-all ${
              activeCategory === 'trig'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Trig
          </button>
          <button
            onClick={() => setActiveCategory('constants')}
            className={`px-3 py-1 rounded-xl font-medium transition-all ${
              activeCategory === 'constants'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Constants
          </button>
        </div>

        {/* 2nd Function Shift Toggle */}
        <button
          onClick={toggleShift}
          className={`px-3 py-1 rounded-xl font-bold border transition-all flex items-center gap-1 active:scale-95 ${
            isShiftActive
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/30'
              : 'bg-slate-800 text-amber-400 border-amber-500/30 hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span>2nd</span>
        </button>
      </div>

      {/* Main Scientific Keypad Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-5 gap-2 sm:gap-2.5">
        {/* Row 1: 2nd, DEG/RAD, (, ), AC */}
        <KeyButton
          label="2nd"
          onClick={toggleShift}
          variant={isShiftActive ? 'action' : 'function'}
          active={isShiftActive}
          title="Toggle inverse trigonometric & power functions"
        />
        <KeyButton
          label={angleUnit}
          onClick={onToggleAngleUnit}
          variant="function"
          title={`Angle mode: ${angleUnit}. Click to toggle.`}
        />
        <KeyButton label="(" onClick={() => onInsert('(')} variant="function" shortcut="(" />
        <KeyButton label=")" onClick={() => onInsert(')')} variant="function" shortcut=")" />
        <KeyButton label="AC" onClick={onClear} variant="danger" shortcut="Esc" title="All Clear" />

        {/* Row 2: Scientific row 1 */}
        {isShiftActive ? (
          <KeyButton label="asin" onClick={() => onInsert('asin(')} variant="trig" shortcut="Shift+S" />
        ) : (
          <KeyButton label="sin" onClick={() => onInsert('sin(')} variant="trig" shortcut="s" />
        )}
        {isShiftActive ? (
          <KeyButton label="acos" onClick={() => onInsert('acos(')} variant="trig" shortcut="Shift+C" />
        ) : (
          <KeyButton label="cos" onClick={() => onInsert('cos(')} variant="trig" shortcut="c" />
        )}
        {isShiftActive ? (
          <KeyButton label="atan" onClick={() => onInsert('atan(')} variant="trig" shortcut="Shift+T" />
        ) : (
          <KeyButton label="tan" onClick={() => onInsert('tan(')} variant="trig" shortcut="t" />
        )}
        <KeyButton label="%" onClick={() => onInsert('%')} variant="function" shortcut="%" />
        <KeyButton label="÷" onClick={() => onInsert('÷')} variant="operator" shortcut="/" />

        {/* Row 3: Scientific row 2 / Powers */}
        {isShiftActive ? (
          <KeyButton label="√" onClick={() => onInsert('√(')} variant="function" />
        ) : (
          <KeyButton label="x²" onClick={() => onInsert('^2')} variant="function" />
        )}
        {isShiftActive ? (
          <KeyButton label="³√" onClick={() => onInsert('³√(')} variant="function" />
        ) : (
          <KeyButton label="x³" onClick={() => onInsert('^3')} variant="function" />
        )}
        <KeyButton label="xʸ" onClick={() => onInsert('^')} variant="function" shortcut="^" />
        {isShiftActive ? (
          <KeyButton label="10ˣ" onClick={() => onInsert('10^(')} variant="function" />
        ) : (
          <KeyButton label="eˣ" onClick={() => onInsert('e^(')} variant="function" />
        )}
        <KeyButton label="×" onClick={() => onInsert('×')} variant="operator" shortcut="*" />

        {/* Row 4: Numbers 7, 8, 9, ln/log, - */}
        <KeyButton label="7" onClick={() => onInsert('7')} variant="number" shortcut="7" />
        <KeyButton label="8" onClick={() => onInsert('8')} variant="number" shortcut="8" />
        <KeyButton label="9" onClick={() => onInsert('9')} variant="number" shortcut="9" />
        {isShiftActive ? (
          <KeyButton label="ln" onClick={() => onInsert('ln(')} variant="function" shortcut="l" />
        ) : (
          <KeyButton label="log₁₀" onClick={() => onInsert('log10(')} variant="function" />
        )}
        <KeyButton label="−" onClick={() => onInsert('−')} variant="operator" shortcut="-" />

        {/* Row 5: Numbers 4, 5, 6, 1/x or x!, + */}
        <KeyButton label="4" onClick={() => onInsert('4')} variant="number" shortcut="4" />
        <KeyButton label="5" onClick={() => onInsert('5')} variant="number" shortcut="5" />
        <KeyButton label="6" onClick={() => onInsert('6')} variant="number" shortcut="6" />
        {isShiftActive ? (
          <KeyButton label="x!" onClick={() => onInsert('!')} variant="function" shortcut="!" />
        ) : (
          <KeyButton label="1/x" onClick={() => onInsert('1/(')} variant="function" />
        )}
        <KeyButton label="+" onClick={() => onInsert('+')} variant="operator" shortcut="+" />

        {/* Row 6: Numbers 1, 2, 3, π or e, = */}
        <KeyButton label="1" onClick={() => onInsert('1')} variant="number" shortcut="1" />
        <KeyButton label="2" onClick={() => onInsert('2')} variant="number" shortcut="2" />
        <KeyButton label="3" onClick={() => onInsert('3')} variant="number" shortcut="3" />
        {isShiftActive ? (
          <KeyButton label="e" onClick={() => onInsert('e')} variant="constant" shortcut="e" />
        ) : (
          <KeyButton label="π" onClick={() => onInsert('π')} variant="constant" shortcut="p" />
        )}
        <KeyButton
          label="="
          onClick={onEvaluate}
          variant="equal"
          className="row-span-2 text-2xl font-bold"
          shortcut="Enter"
        />

        {/* Row 7: 0, ., ±, Mod */}
        <KeyButton label="0" onClick={() => onInsert('0')} variant="number" shortcut="0" />
        <KeyButton label="." onClick={() => onInsert('.')} variant="number" shortcut="." />
        <KeyButton label="±" onClick={() => onInsert('(-')} variant="number" />
        <KeyButton label="mod" onClick={() => onInsert(' mod ')} variant="function" />
      </div>

      {/* Auxiliary / Secondary Functions Drawer */}
      {(activeCategory === 'scientific' || activeCategory === 'all') && (
        <div className="mt-2 pt-3 border-t border-white/10 grid grid-cols-4 sm:grid-cols-6 gap-2">
          <KeyButton label="sinh" onClick={() => onInsert('sinh(')} variant="trig" />
          <KeyButton label="cosh" onClick={() => onInsert('cosh(')} variant="trig" />
          <KeyButton label="tanh" onClick={() => onInsert('tanh(')} variant="trig" />
          <KeyButton label="|x|" onClick={() => onInsert('abs(')} variant="function" />
          <KeyButton label="rand" onClick={() => onInsert('rand()')} variant="function" />
          <KeyButton label="round" onClick={() => onInsert('round(')} variant="function" />
          <KeyButton label="floor" onClick={() => onInsert('floor(')} variant="function" />
          <KeyButton label="ceil" onClick={() => onInsert('ceil(')} variant="function" />
          <KeyButton label="log₂" onClick={() => onInsert('log2(')} variant="function" />
          <KeyButton label="sec" onClick={() => onInsert('sec(')} variant="trig" />
          <KeyButton label="csc" onClick={() => onInsert('csc(')} variant="trig" />
          <KeyButton label="cot" onClick={() => onInsert('cot(')} variant="trig" />
        </div>
      )}

      {/* Constants Drawer */}
      {(activeCategory === 'constants' || activeCategory === 'all') && (
        <div className="mt-2 pt-2 grid grid-cols-4 gap-2">
          <KeyButton label="π (Pi)" subLabel="3.14159..." onClick={() => onInsert('π')} variant="constant" />
          <KeyButton label="e (Euler)" subLabel="2.71828..." onClick={() => onInsert('e')} variant="constant" />
          <KeyButton label="τ (Tau)" subLabel="2*pi" onClick={() => onInsert('τ')} variant="constant" />
          <KeyButton label="φ (Phi)" subLabel="1.61803..." onClick={() => onInsert('φ')} variant="constant" />
        </div>
      )}
    </div>
  );
};
