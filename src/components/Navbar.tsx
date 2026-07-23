import React from 'react';
import {
  Calculator,
  History,
  Settings as SettingsIcon,
  Keyboard as KeyboardIcon,
  Activity,
  ArrowRightLeft,
  Moon,
  Sun,
  Palette,
  Binary,
  FunctionSquare,
  Landmark,
  Sparkles,
} from 'lucide-react';
import { AppTheme, CalcTabMode } from '../types';

interface NavbarProps {
  activeTab: CalcTabMode;
  setActiveTab: (tab: CalcTabMode) => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  theme,
  setTheme,
  onOpenHistory,
  onOpenSettings,
  onOpenShortcuts,
  historyCount,
}) => {
  const isDark = theme !== 'light-pearl';

  const cycleTheme = () => {
    const themes: AppTheme[] = ['dark-obsidian', 'midnight-cyber', 'emerald-studio', 'sunset-bronze', 'light-pearl'];
    const nextIdx = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIdx]);
  };

  return (
    <header className="w-full backdrop-blur-md bg-opacity-80 border-b border-white/10 px-4 py-3 sticky top-0 z-30 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-fuchsia-500 shadow-lg shadow-indigo-500/25 p-0.5">
            <div className="w-full h-full bg-slate-950/80 rounded-[10px] flex items-center justify-center backdrop-blur-sm">
              <Calculator className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold tracking-tight text-lg bg-gradient-to-r from-cyan-400 via-indigo-200 to-fuchsia-400 bg-clip-text text-transparent">
                Aetheria <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">STUDIO</span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">AI Scientific, Matrix & Graphical Engine</p>
          </div>
        </div>

        {/* Tab Navigation Modes */}
        <nav className="flex items-center gap-1 overflow-x-auto max-w-full scrollbar-none bg-slate-900/60 p-1.5 rounded-2xl border border-white/10 shadow-inner">
          <button
            onClick={() => setActiveTab('scientific')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'scientific'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Scientific</span>
          </button>

          <button
            onClick={() => setActiveTab('graphing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'graphing'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Graphing</span>
          </button>

          <button
            onClick={() => setActiveTab('equations')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'equations'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <FunctionSquare className="w-3.5 h-3.5 text-indigo-400" />
            <span>Equations</span>
          </button>

          <button
            onClick={() => setActiveTab('finance')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'finance'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Landmark className="w-3.5 h-3.5 text-emerald-400" />
            <span>Finance</span>
          </button>

          <button
            onClick={() => setActiveTab('converter')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'converter'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Converter</span>
          </button>

          <button
            onClick={() => setActiveTab('programmer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
              activeTab === 'programmer'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Binary className="w-3.5 h-3.5" />
            <span>Base / Prog</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-assistant')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              activeTab === 'ai-assistant'
                ? 'bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white shadow-md shadow-fuchsia-500/20'
                : 'text-fuchsia-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 animate-pulse" />
            <span>AI Tutor</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5">
          {/* Quick Theme Cycle */}
          <button
            onClick={cycleTheme}
            title={`Current theme: ${theme}. Click to switch theme.`}
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/60 border border-white/10 transition-all active:scale-95 flex items-center gap-1"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            <Palette className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
          </button>

          {/* History Drawer Toggle */}
          <button
            onClick={onOpenHistory}
            title="Calculation History"
            className="relative p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/60 border border-white/10 transition-all active:scale-95"
          >
            <History className="w-4 h-4 text-cyan-400" />
            {historyCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {historyCount > 9 ? '9+' : historyCount}
              </span>
            )}
          </button>

          {/* Keyboard Shortcuts Reference */}
          <button
            onClick={onOpenShortcuts}
            title="Keyboard Shortcuts"
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/60 border border-white/10 transition-all active:scale-95 hidden sm:block"
          >
            <KeyboardIcon className="w-4 h-4 text-indigo-300" />
          </button>

          {/* Settings Modal */}
          <button
            onClick={onOpenSettings}
            title="Settings"
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-700/60 border border-white/10 transition-all active:scale-95"
          >
            <SettingsIcon className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>
    </header>
  );
};
