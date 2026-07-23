import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '0 - 9', description: 'Numeric input' },
    { key: '+ - * / %', description: 'Basic operators' },
    { key: 'Enter or =', description: 'Evaluate result' },
    { key: 'Backspace', description: 'Delete last character' },
    { key: 'Escape', description: 'All Clear (AC)' },
    { key: 'c', description: 'Clear Entry (CE)' },
    { key: '( )', description: 'Parentheses' },
    { key: 's / Shift+S', description: 'sin(x) / asin(x)' },
    { key: 'c / Shift+C', description: 'cos(x) / acos(x)' },
    { key: 't / Shift+T', description: 'tan(x) / atan(x)' },
    { key: 'l', description: 'ln(x) natural logarithm' },
    { key: 'p', description: 'π (Pi)' },
    { key: 'e', description: "e (Euler's number)" },
    { key: '^', description: 'Power xʸ' },
    { key: '!', description: 'Factorial x!' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-3xl shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold text-lg text-white">Keyboard Shortcuts</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 max-h-[60vh] overflow-y-auto pr-1">
          {shortcuts.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs"
            >
              <span className="text-slate-400">{item.description}</span>
              <kbd className="px-2 py-1 rounded-lg bg-slate-800 text-cyan-300 font-mono font-bold border border-white/10 text-[11px]">
                {item.key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 transition-all mt-2"
        >
          Got it
        </button>
      </div>
    </div>
  );
};
