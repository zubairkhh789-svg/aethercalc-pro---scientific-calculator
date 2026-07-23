import React, { useState } from 'react';
import { HistoryItem } from '../types';
import {
  X,
  Trash2,
  Copy,
  Star,
  Search,
  Download,
  Check,
  RotateCcw,
  Clock,
  Sparkles
} from 'lucide-react';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectHistoryItem: (item: HistoryItem, mode: 'expression' | 'result') => void;
  onClearHistory: () => void;
  onToggleFavorite?: (id: string) => void;
  onDeleteHistoryItem?: (id: string) => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistoryItem,
  onClearHistory,
  onToggleFavorite,
  onDeleteHistoryItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.expression.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.result.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorite = favoriteOnly ? !!item.isFavorite : true;
    return matchesSearch && matchesFavorite;
  });

  const handleCopy = (id: string, text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportCSV = () => {
    if (history.length === 0) return;
    const csvLines = ['Timestamp,Expression,Result,AngleUnit'];
    history.forEach((item) => {
      const date = new Date(item.timestamp).toISOString();
      csvLines.push(`"${date}","${item.expression.replace(/"/g, '""')}","${item.result}","${item.angleUnit}"`);
    });

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AetherCalc_History_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm transition-opacity animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border-l border-white/10 h-full flex flex-col shadow-2xl p-5 overflow-hidden">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-lg text-white">Calculation History</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="py-3 flex flex-col gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search equations or results..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950/80 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <button
              onClick={() => setFavoriteOnly(!favoriteOnly)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
                favoriteOnly
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-semibold'
                  : 'bg-slate-800/50 text-slate-400 border-white/10 hover:text-slate-200'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${favoriteOnly ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span>Starred Formulas</span>
            </button>

            <div className="flex items-center gap-2">
              {history.length > 0 && (
                <button
                  onClick={handleExportCSV}
                  title="Export History to CSV"
                  className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-white/5 rounded-lg transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              )}
              {history.length > 0 && (
                <button
                  onClick={onClearHistory}
                  title="Clear all history"
                  className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* History Items Scroll Area */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 my-2">
          {filteredHistory.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-center text-slate-500 gap-2">
              <Sparkles className="w-8 h-8 opacity-40 text-cyan-400" />
              <p className="text-xs">No saved calculations found.</p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div
                key={item.id}
                className="group relative bg-slate-950/60 hover:bg-slate-800/60 border border-white/5 hover:border-cyan-500/30 rounded-2xl p-3 transition-all cursor-pointer flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-mono border border-cyan-500/20">
                    {item.angleUnit}
                  </span>
                  <div className="flex items-center gap-1">
                    {onToggleFavorite && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(item.id);
                        }}
                        className="p-1 text-slate-500 hover:text-amber-400 transition-colors"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            item.isFavorite ? 'fill-amber-400 text-amber-400' : ''
                          }`}
                        />
                      </button>
                    )}
                    {onDeleteHistoryItem && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteHistoryItem(item.id);
                        }}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Expression */}
                <div
                  onClick={() => onSelectHistoryItem(item, 'expression')}
                  title="Click to insert this expression into calculator"
                  className="font-mono text-xs text-slate-300 break-all hover:text-cyan-300 transition-colors"
                >
                  {item.expression}
                </div>

                {/* Result */}
                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                  <div
                    onClick={() => onSelectHistoryItem(item, 'result')}
                    title="Click to insert this result into calculator"
                    className="font-mono font-bold text-sm text-cyan-400 hover:text-cyan-200 transition-colors"
                  >
                    = {item.formattedResult || item.result}
                  </div>

                  <button
                    onClick={(e) => handleCopy(item.id, item.result, e)}
                    className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    title="Copy result"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 text-center text-[11px] text-slate-500">
          Showing {filteredHistory.length} entry/entries. Saved locally.
        </div>
      </div>
    </div>
  );
};
