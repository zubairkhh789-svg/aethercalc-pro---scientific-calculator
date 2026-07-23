import React, { useState } from 'react';
import { Binary, Copy, Check } from 'lucide-react';

export const ProgrammerCalculator: React.FC = () => {
  const [decInput, setDecInput] = useState<string>('255');
  const [copied, setCopied] = useState<string | null>(null);

  const decVal = parseInt(decInput, 10);
  const isValid = !isNaN(decVal) && isFinite(decVal);

  const binStr = isValid ? (decVal >>> 0).toString(2).padStart(16, '0') : '0000000000000000';
  const octStr = isValid ? (decVal >>> 0).toString(8) : '0';
  const hexStr = isValid ? (decVal >>> 0).toString(16).toUpperCase() : '0';

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Binary className="w-5 h-5 text-indigo-400" />
          <h2 className="font-bold text-base text-white">Programmer Base & Bitwise Converter</h2>
        </div>
      </div>

      {/* Decimal Input */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs text-slate-400 font-medium">Decimal Number (Base 10)</label>
        <input
          type="number"
          value={decInput}
          onChange={(e) => setDecInput(e.target.value)}
          placeholder="Enter integer..."
          className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-2.5 text-xl font-mono text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* Base Conversions Cards */}
      <div className="grid grid-cols-1 gap-2.5">
        {/* Hexadecimal */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-white/10">
          <div>
            <div className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">HEX (Base 16)</div>
            <div className="font-mono text-base font-bold text-white tracking-widest">0x{hexStr}</div>
          </div>
          <button
            onClick={() => handleCopy(`0x${hexStr}`, 'HEX')}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {copied === 'HEX' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Decimal */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-white/10">
          <div>
            <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">DEC (Base 10)</div>
            <div className="font-mono text-base font-bold text-white tracking-widest">{isValid ? decVal : 0}</div>
          </div>
          <button
            onClick={() => handleCopy(decVal.toString(), 'DEC')}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {copied === 'DEC' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Octal */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-white/10">
          <div>
            <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">OCT (Base 8)</div>
            <div className="font-mono text-base font-bold text-white tracking-widest">0o{octStr}</div>
          </div>
          <button
            onClick={() => handleCopy(`0o${octStr}`, 'OCT')}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {copied === 'OCT' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Binary */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 border border-white/10">
          <div>
            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">BIN (Base 2)</div>
            <div className="font-mono text-sm font-bold text-emerald-300 tracking-wider break-all">
              {binStr.match(/.{1,4}/g)?.join(' ') || binStr}
            </div>
          </div>
          <button
            onClick={() => handleCopy(binStr, 'BIN')}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all shrink-0"
          >
            {copied === 'BIN' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
