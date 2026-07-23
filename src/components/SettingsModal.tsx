import React from 'react';
import { CalculatorSettings, AppTheme, AngleUnit, DisplayNotation } from '../types';
import {
  X,
  Settings,
  Volume2,
  VolumeX,
  Palette,
  Sliders,
  Check,
  RotateCcw,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { DEFAULT_SETTINGS } from '../utils/storage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: CalculatorSettings;
  onUpdateSettings: (newSettings: Partial<CalculatorSettings>) => void;
  onResetSettings: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
}) => {
  if (!isOpen) return null;

  const themeOptions: { id: AppTheme; name: string; color: string }[] = [
    { id: 'dark-obsidian', name: 'Dark Obsidian', color: 'bg-slate-900' },
    { id: 'midnight-cyber', name: 'Midnight Cyber', color: 'bg-indigo-950' },
    { id: 'emerald-studio', name: 'Emerald Studio', color: 'bg-emerald-950' },
    { id: 'sunset-bronze', name: 'Sunset Bronze', color: 'bg-stone-900' },
    { id: 'light-pearl', name: 'Light Pearl', color: 'bg-slate-100 border border-slate-300' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-3xl shadow-2xl p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-lg text-white">Calculator Preferences</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Selector */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-cyan-400" />
            <span>Visual Theme</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {themeOptions.map((item) => (
              <button
                key={item.id}
                onClick={() => onUpdateSettings({ theme: item.id })}
                className={`flex items-center gap-2 p-2.5 rounded-2xl border text-xs font-medium transition-all ${
                  settings.theme === item.id
                    ? 'border-cyan-400 bg-cyan-500/10 text-white shadow-md'
                    : 'border-white/10 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${item.color} shrink-0`} />
                <span className="truncate">{item.name}</span>
                {settings.theme === item.id && <Check className="w-3.5 h-3.5 text-cyan-400 ml-auto shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Angle Unit */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div>
            <div className="text-xs font-semibold text-slate-200">Default Angle Mode</div>
            <div className="text-[11px] text-slate-400">Trigonometric input interpretation</div>
          </div>
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => onUpdateSettings({ angleUnit: 'DEG' })}
              className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                settings.angleUnit === 'DEG' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              DEG
            </button>
            <button
              onClick={() => onUpdateSettings({ angleUnit: 'RAD' })}
              className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                settings.angleUnit === 'RAD' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              RAD
            </button>
          </div>
        </div>

        {/* Decimal Precision Slider */}
        <div className="flex flex-col gap-2 py-2 border-t border-white/5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-200">Decimal Precision</span>
            <span className="font-mono text-cyan-400 font-bold">{settings.precision} digits</span>
          </div>
          <input
            type="range"
            min={2}
            max={15}
            value={settings.precision}
            onChange={(e) => onUpdateSettings({ precision: Number(e.target.value) })}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>2 digits</span>
            <span>8 digits (Default)</span>
            <span>15 digits</span>
          </div>
        </div>

        {/* Display Notation Mode */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div>
            <div className="text-xs font-semibold text-slate-200">Number Format Notation</div>
            <div className="text-[11px] text-slate-400">Display output format</div>
          </div>
          <select
            value={settings.notation}
            onChange={(e) => onUpdateSettings({ notation: e.target.value as DisplayNotation })}
            className="bg-slate-950 border border-white/10 rounded-xl px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="AUTO">Auto Scientific</option>
            <option value="FIXED">Standard Decimal</option>
            <option value="SCI">Scientific (1.23e+4)</option>
            <option value="ENG">Engineering (12.3e+3)</option>
          </select>
        </div>

        {/* Thousands Separators */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div>
            <div className="text-xs font-semibold text-slate-200">Thousands Separator (,)</div>
            <div className="text-[11px] text-slate-400">e.g., 1,234,567.89</div>
          </div>
          <input
            type="checkbox"
            checked={settings.thousandsSeparator}
            onChange={(e) => onUpdateSettings({ thousandsSeparator: e.target.checked })}
            className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
          />
        </div>

        {/* Audio Sound FX */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            {settings.soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            <div>
              <div className="text-xs font-semibold text-slate-200">Audio Key Click Tones</div>
              <div className="text-[11px] text-slate-400">Synthesized Web Audio tactile sound</div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.soundEnabled}
            onChange={(e) => onUpdateSettings({ soundEnabled: e.target.checked })}
            className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
          />
        </div>

        {/* Haptic Vibration */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-indigo-400" />
            <div>
              <div className="text-xs font-semibold text-slate-200">Haptic Vibration</div>
              <div className="text-[11px] text-slate-400">Tactile motor feedback on touch</div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.vibrationEnabled}
            onChange={(e) => onUpdateSettings({ vibrationEnabled: e.target.checked })}
            className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
          />
        </div>

        {/* Auto Copy Result */}
        <div className="flex items-center justify-between py-2 border-t border-white/5">
          <div>
            <div className="text-xs font-semibold text-slate-200">Auto Copy Result on Equal (=)</div>
            <div className="text-[11px] text-slate-400">Automatically copy final result to clipboard</div>
          </div>
          <input
            type="checkbox"
            checked={settings.autoCopyResult}
            onChange={(e) => onUpdateSettings({ autoCopyResult: e.target.checked })}
            className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
          />
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={onResetSettings}
            className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 p-2 rounded-xl hover:bg-rose-500/10 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
