import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { HistoryPanel } from './components/HistoryPanel';
import { SettingsModal } from './components/SettingsModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { GraphPlotter } from './components/GraphPlotter';
import { UnitConverter } from './components/UnitConverter';
import { ProgrammerCalculator } from './components/ProgrammerCalculator';
import { EquationSolver } from './components/EquationSolver';
import { FinancialCalculator } from './components/FinancialCalculator';
import { AiMathAssistant } from './components/AiMathAssistant';

import {
  CalculatorSettings,
  HistoryItem,
  MemoryState,
  CalcTabMode,
  AppTheme
} from './types';

import {
  loadSettings,
  saveSettings,
  loadHistory,
  saveHistory,
  loadMemory,
  saveMemory,
  DEFAULT_SETTINGS
} from './utils/storage';

import {
  evaluateMathExpression,
  autoCloseParentheses
} from './utils/mathEvaluator';

import { playSound } from './utils/audio';

export default function App() {
  // App Configurations & States
  const [settings, setSettings] = useState<CalculatorSettings>(DEFAULT_SETTINGS);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [memory, setMemory] = useState<MemoryState>({ value: 0, hasMemory: false });

  // Calculator Active State
  const [expression, setExpression] = useState<string>('');
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [lastRawResult, setLastRawResult] = useState<string | null>(null);

  // Tab & Modals State
  const [activeTab, setActiveTab] = useState<CalcTabMode>('scientific');
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);

  // Load Initial Data from LocalStorage
  useEffect(() => {
    setSettings(loadSettings());
    setHistory(loadHistory());
    setMemory(loadMemory());
  }, []);

  // Save Settings on Change
  const updateSettings = (newPartial: Partial<CalculatorSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newPartial };
      saveSettings(updated);
      return updated;
    });
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
  };

  // Live Expression Evaluation Result
  const liveEvalResult = evaluateMathExpression(
    expression,
    settings.angleUnit,
    settings.precision,
    settings.thousandsSeparator,
    settings.notation,
    true
  );

  const currentPreview = liveEvalResult.success
    ? (liveEvalResult.formattedResult ?? String(liveEvalResult.value))
    : null;

  const currentError = !liveEvalResult.success && expression.trim() !== ''
    ? (liveEvalResult.error ?? null)
    : null;

  // Insert value or operator into current expression
  const handleInsert = (value: string) => {
    if (isEvaluated) {
      // If user typed an operator right after evaluating, chain off last raw result (unformatted without commas)
      const isOperator = ['+', '−', '×', '÷', '%', '^', ' mod '].includes(value);
      if (isOperator && (lastRawResult || lastResult)) {
        const base = lastRawResult || lastResult?.replace(/,/g, '') || '';
        setExpression(base + value);
      } else {
        setExpression(value);
      }
      setIsEvaluated(false);
    } else {
      setExpression((prev) => prev + value);
    }
  };

  const handleClear = () => {
    setExpression('');
    setLastResult(null);
    setLastRawResult(null);
    setIsEvaluated(false);
  };

  const handleClearEntry = () => {
    setExpression('');
    setIsEvaluated(false);
  };

  const handleBackspace = () => {
    if (isEvaluated) {
      setExpression('');
      setIsEvaluated(false);
    } else {
      setExpression((prev) => prev.slice(0, -1));
    }
  };

  // Perform Final Evaluation (=)
  const handleEvaluate = useCallback(() => {
    if (!expression || expression.trim() === '') return;

    const evalResult = evaluateMathExpression(
      expression,
      settings.angleUnit,
      settings.precision,
      settings.thousandsSeparator,
      settings.notation,
      false
    );

    if (evalResult.success) {
      const resFormatted = evalResult.formattedResult ?? String(evalResult.value);
      const resRaw = String(evalResult.value);

      setLastResult(resFormatted);
      setLastRawResult(resRaw);
      setIsEvaluated(true);

      // Save to History
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        expression: autoCloseParentheses(expression),
        result: resRaw,
        formattedResult: resFormatted,
        timestamp: Date.now(),
        angleUnit: settings.angleUnit,
      };

      setHistory((prev) => {
        const updated = [newItem, ...prev];
        saveHistory(updated);
        return updated;
      });

      // Auto copy if enabled
      if (settings.autoCopyResult) {
        navigator.clipboard.writeText(resFormatted);
      }

      playSound('equal', settings.soundEnabled);
    } else {
      playSound('error', settings.soundEnabled);
    }
  }, [expression, settings]);

  // Memory Actions
  const handleMemoryAction = (action: 'MC' | 'MR' | 'MS' | 'M+' | 'M-') => {
    const currentNum = liveEvalResult.success && typeof liveEvalResult.value === 'number'
      ? liveEvalResult.value
      : 0;

    switch (action) {
      case 'MC':
        {
          const newMem = { value: 0, hasMemory: false };
          setMemory(newMem);
          saveMemory(newMem);
        }
        break;
      case 'MR':
        if (memory.hasMemory) {
          handleInsert(memory.value.toString());
        }
        break;
      case 'MS':
        {
          const newMem = { value: currentNum, hasMemory: true, lastUpdated: Date.now() };
          setMemory(newMem);
          saveMemory(newMem);
        }
        break;
      case 'M+':
        {
          const newMem = { value: memory.value + currentNum, hasMemory: true, lastUpdated: Date.now() };
          setMemory(newMem);
          saveMemory(newMem);
        }
        break;
      case 'M-':
        {
          const newMem = { value: memory.value - currentNum, hasMemory: true, lastUpdated: Date.now() };
          setMemory(newMem);
          saveMemory(newMem);
        }
        break;
    }
  };

  // History Interactions
  const handleSelectHistoryItem = (item: HistoryItem, mode: 'expression' | 'result') => {
    if (mode === 'expression') {
      setExpression(item.expression);
    } else {
      setExpression((prev) => prev + (item.formattedResult || item.result));
    }
    setIsEvaluated(false);
    setIsHistoryOpen(false);
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const handleToggleFavorite = (id: string) => {
    setHistory((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      );
      saveHistory(updated);
      return updated;
    });
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveHistory(updated);
      return updated;
    });
  };

  // Keyboard Shortcuts Binding
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key events if focused on input elements
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      const key = e.key;

      if (key >= '0' && key <= '9') {
        handleInsert(key);
      } else if (key === '.') {
        handleInsert('.');
      } else if (key === '+') {
        handleInsert('+');
      } else if (key === '-') {
        handleInsert('−');
      } else if (key === '*') {
        handleInsert('×');
      } else if (key === '/') {
        e.preventDefault();
        handleInsert('÷');
      } else if (key === '%') {
        handleInsert('%');
      } else if (key === '^') {
        handleInsert('^');
      } else if (key === '(' || key === ')') {
        handleInsert(key);
      } else if (key === '!') {
        handleInsert('!');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleEvaluate();
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (key === 'Escape') {
        e.preventDefault();
        handleClear();
      } else if (key === 'c' || key === 'C') {
        if (!e.ctrlKey && !e.metaKey) {
          handleInsert('cos(');
        }
      } else if (key === 's' || key === 'S') {
        if (!e.ctrlKey && !e.metaKey) {
          handleInsert('sin(');
        }
      } else if (key === 't' || key === 'T') {
        if (!e.ctrlKey && !e.metaKey) {
          handleInsert('tan(');
        }
      } else if (key === 'l' || key === 'L') {
        handleInsert('ln(');
      } else if (key === 'p' || key === 'P') {
        handleInsert('π');
      } else if (key === 'e' || key === 'E') {
        if (!e.ctrlKey && !e.metaKey) {
          handleInsert('e');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleEvaluate, isEvaluated, lastResult]);

  // Dynamic Theme Styling Classes
  const getThemeClass = (t: AppTheme) => {
    switch (t) {
      case 'midnight-cyber':
        return 'bg-gradient-to-br from-indigo-950 via-slate-950 to-purple-950 text-slate-100';
      case 'emerald-studio':
        return 'bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 text-slate-100';
      case 'sunset-bronze':
        return 'bg-gradient-to-br from-stone-950 via-neutral-900 to-amber-950 text-slate-100';
      case 'light-pearl':
        return 'bg-gradient-to-br from-slate-100 via-slate-200 to-indigo-50 text-slate-900';
      case 'dark-obsidian':
      default:
        return 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100';
    }
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 font-sans ${getThemeClass(settings.theme)} flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950`}>
      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={settings.theme}
        setTheme={(t) => updateSettings({ theme: t })}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        historyCount={history.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-3 sm:p-6 flex flex-col items-center justify-center my-auto">
        {activeTab === 'scientific' && (
          <div className="w-full max-w-xl flex flex-col gap-4 animate-fade-in">
            {/* Display Component */}
            <Display
              expression={expression}
              resultPreview={currentPreview}
              error={currentError}
              angleUnit={settings.angleUnit}
              onToggleAngleUnit={() =>
                updateSettings({ angleUnit: settings.angleUnit === 'DEG' ? 'RAD' : 'DEG' })
              }
              notation={settings.notation}
              memory={memory}
              onMemoryAction={handleMemoryAction}
              onCopyResult={(text) => navigator.clipboard.writeText(text)}
              onClear={handleClear}
              onBackspace={handleBackspace}
              isEvaluated={isEvaluated}
            />

            {/* Keypad Component */}
            <Keypad
              onInsert={handleInsert}
              onClear={handleClear}
              onClearEntry={handleClearEntry}
              onBackspace={handleBackspace}
              onEvaluate={handleEvaluate}
              angleUnit={settings.angleUnit}
              onToggleAngleUnit={() =>
                updateSettings({ angleUnit: settings.angleUnit === 'DEG' ? 'RAD' : 'DEG' })
              }
              soundEnabled={settings.soundEnabled}
              vibrationEnabled={settings.vibrationEnabled}
            />
          </div>
        )}

        {activeTab === 'graphing' && (
          <div className="w-full animate-fade-in">
            <GraphPlotter
              initialExpression={expression || 'sin(x)'}
              angleUnit={settings.angleUnit}
            />
          </div>
        )}

        {activeTab === 'equations' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <EquationSolver />
          </div>
        )}

        {activeTab === 'finance' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <FinancialCalculator />
          </div>
        )}

        {activeTab === 'converter' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <UnitConverter />
          </div>
        )}

        {activeTab === 'programmer' && (
          <div className="w-full max-w-xl mx-auto animate-fade-in">
            <ProgrammerCalculator />
          </div>
        )}

        {activeTab === 'ai-assistant' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <AiMathAssistant
              initialExpression={expression}
              onSendToCalculator={(expr) => {
                setExpression(expr);
                setActiveTab('scientific');
              }}
            />
          </div>
        )}
      </main>

      {/* Footer Branding & Quick Info */}
      <footer className="py-3 px-4 text-center text-xs text-slate-500 border-t border-white/5 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Aetheria Math Studio &copy; 2026 &bull; Precision Scientific & AI Engine</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsShortcutsOpen(true)}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Shortcuts Guide
            </button>
            <span>&bull;</span>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Preferences
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistoryItem={handleSelectHistoryItem}
        onClearHistory={handleClearHistory}
        onToggleFavorite={handleToggleFavorite}
        onDeleteHistoryItem={handleDeleteHistoryItem}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
        onResetSettings={handleResetSettings}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
