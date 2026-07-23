import React, { useState } from 'react';
import { ArrowRightLeft, Binary, Sparkles, Copy, Check } from 'lucide-react';
import { UnitCategory } from '../types';

export const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [fromValue, setFromValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('m');
  const [toUnit, setToUnit] = useState<string>('ft');
  const [copied, setCopied] = useState(false);

  // Unit category definitions
  const unitsData: Record<UnitCategory, { name: string; symbol: string; ratio: number }[]> = {
    length: [
      { name: 'Meters', symbol: 'm', ratio: 1 },
      { name: 'Kilometers', symbol: 'km', ratio: 1000 },
      { name: 'Centimeters', symbol: 'cm', ratio: 0.01 },
      { name: 'Millimeters', symbol: 'mm', ratio: 0.001 },
      { name: 'Miles', symbol: 'mi', ratio: 1609.344 },
      { name: 'Yards', symbol: 'yd', ratio: 0.9144 },
      { name: 'Feet', symbol: 'ft', ratio: 0.3048 },
      { name: 'Inches', symbol: 'in', ratio: 0.0254 },
    ],
    mass: [
      { name: 'Kilograms', symbol: 'kg', ratio: 1 },
      { name: 'Grams', symbol: 'g', ratio: 0.001 },
      { name: 'Milligrams', symbol: 'mg', ratio: 0.000001 },
      { name: 'Pounds', symbol: 'lb', ratio: 0.45359237 },
      { name: 'Ounces', symbol: 'oz', ratio: 0.02834952 },
      { name: 'Metric Tons', symbol: 't', ratio: 1000 },
    ],
    temperature: [
      { name: 'Celsius', symbol: '°C', ratio: 1 },
      { name: 'Fahrenheit', symbol: '°F', ratio: 1 },
      { name: 'Kelvin', symbol: 'K', ratio: 1 },
    ],
    volume: [
      { name: 'Liters', symbol: 'L', ratio: 1 },
      { name: 'Milliliters', symbol: 'mL', ratio: 0.001 },
      { name: 'Gallons (US)', symbol: 'gal', ratio: 3.78541 },
      { name: 'Quarts (US)', symbol: 'qt', ratio: 0.946353 },
      { name: 'Cubic Meters', symbol: 'm³', ratio: 1000 },
    ],
    speed: [
      { name: 'Meters / second', symbol: 'm/s', ratio: 1 },
      { name: 'Kilometers / hour', symbol: 'km/h', ratio: 0.277778 },
      { name: 'Miles / hour', symbol: 'mph', ratio: 0.44704 },
      { name: 'Knots', symbol: 'kn', ratio: 0.514444 },
    ],
    data: [
      { name: 'Bytes', symbol: 'B', ratio: 1 },
      { name: 'Kilobytes', symbol: 'KB', ratio: 1024 },
      { name: 'Megabytes', symbol: 'MB', ratio: 1048576 },
      { name: 'Gigabytes', symbol: 'GB', ratio: 1073741824 },
      { name: 'Terabytes', symbol: 'TB', ratio: 1099511627776 },
    ],
    time: [
      { name: 'Seconds', symbol: 's', ratio: 1 },
      { name: 'Minutes', symbol: 'min', ratio: 60 },
      { name: 'Hours', symbol: 'hr', ratio: 3600 },
      { name: 'Days', symbol: 'day', ratio: 86400 },
      { name: 'Weeks', symbol: 'wk', ratio: 604800 },
    ],
    area: [
      { name: 'Square Meters', symbol: 'm²', ratio: 1 },
      { name: 'Square Kilometers', symbol: 'km²', ratio: 1000000 },
      { name: 'Square Feet', symbol: 'ft²', ratio: 0.092903 },
      { name: 'Acres', symbol: 'ac', ratio: 4046.86 },
      { name: 'Hectares', symbol: 'ha', ratio: 10000 },
    ],
  };

  // Convert calculation logic
  const calculateResult = (): string => {
    const val = parseFloat(fromValue);
    if (isNaN(val)) return '0';

    if (category === 'temperature') {
      if (fromUnit === toUnit) return val.toString();
      // Temperature special formulas
      let celsius = val;
      if (fromUnit === '°F') celsius = ((val - 32) * 5) / 9;
      if (fromUnit === 'K') celsius = val - 273.15;

      if (toUnit === '°C') return celsius.toFixed(4);
      if (toUnit === '°F') return ((celsius * 9) / 5 + 32).toFixed(4);
      if (toUnit === 'K') return (celsius + 273.15).toFixed(4);
      return celsius.toString();
    }

    const currentList = unitsData[category] || [];
    const uFrom = currentList.find((u) => u.symbol === fromUnit) || currentList[0];
    const uTo = currentList.find((u) => u.symbol === toUnit) || currentList[1];

    if (!uFrom || !uTo) return '0';

    // Convert to base unit then to target
    const baseVal = val * uFrom.ratio;
    const result = baseVal / uTo.ratio;

    return parseFloat(result.toFixed(8)).toString();
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const outputVal = calculateResult();

  const handleCopy = () => {
    navigator.clipboard.writeText(`${fromValue} ${fromUnit} = ${outputVal} ${toUnit}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
          <h2 className="font-bold text-base text-white">Universal Unit Converter</h2>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
        {(Object.keys(unitsData) as UnitCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              const list = unitsData[cat];
              setFromUnit(list[0].symbol);
              setToUnit(list[1].symbol);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
              category === cat
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Converter Input & Output Card */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-slate-900/60 p-4 rounded-2xl border border-white/10">
        {/* From Input */}
        <div className="sm:col-span-5 flex flex-col gap-2">
          <label className="text-xs text-slate-400 font-medium">From Value</label>
          <input
            type="number"
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-lg font-mono text-white focus:outline-none focus:border-cyan-400"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
          >
            {unitsData[category].map((u) => (
              <option key={u.symbol} value={u.symbol}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="sm:col-span-2 flex justify-center py-2">
          <button
            onClick={handleSwap}
            title="Swap units"
            className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-white/10 transition-all active:scale-95 shadow-md"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        </div>

        {/* To Output */}
        <div className="sm:col-span-5 flex flex-col gap-2">
          <label className="text-xs text-slate-400 font-medium">Converted Result</label>
          <div className="w-full bg-slate-950 border border-cyan-500/30 rounded-xl px-3 py-2 text-lg font-mono font-bold text-cyan-300 overflow-x-auto truncate">
            {outputVal}
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
          >
            {unitsData[category].map((u) => (
              <option key={u.symbol} value={u.symbol}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-white/10 transition-all"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
          <span>{copied ? 'Copied' : 'Copy Result'}</span>
        </button>
      </div>
    </div>
  );
};
