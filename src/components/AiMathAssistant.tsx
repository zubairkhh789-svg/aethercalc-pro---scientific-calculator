import React, { useState } from 'react';
import { Sparkles, Send, BookOpen, Lightbulb, HelpCircle, Copy, Check, Loader2, ArrowUpRight } from 'lucide-react';

interface AiMathAssistantProps {
  initialExpression?: string;
  onSendToCalculator?: (expr: string) => void;
}

export const AiMathAssistant: React.FC<AiMathAssistantProps> = ({
  initialExpression = '',
  onSendToCalculator,
}) => {
  const [prompt, setPrompt] = useState(initialExpression ? `Explain and solve: ${initialExpression}` : '');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const samplePrompts = [
    { label: "Euler's Identity", query: "Explain Euler's identity e^(i*pi) + 1 = 0 and why it connects 5 fundamental constants." },
    { label: "Quadratic Formula", query: "Derive the quadratic formula ax^2 + bx + c = 0 step by step." },
    { label: "Trig Integrals", query: "Explain how to calculate the integral of sin^2(x) dx step by step." },
    { label: "Matrix Determinant", query: "Explain how to calculate the determinant of a 3x3 matrix with an example." },
    { label: "Compound Interest", query: "Explain the formula for continuous compound interest A = P*e^(rt)." },
  ];

  const handleSolve = async (customPrompt?: string) => {
    const textToSubmit = customPrompt || prompt;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai-math', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSubmit }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate AI response');
      }

      setResponse(data.result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error connecting to AI service';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-950/80 border border-white/10 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-fuchsia-500 text-slate-950 font-bold">
            <Sparkles className="w-4 h-4 fill-slate-950" />
          </div>
          <div>
            <h2 className="font-bold text-base text-white flex items-center gap-2">
              Gemini AI Math Assistant & Tutor
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                PRO AI
              </span>
            </h2>
            <p className="text-xs text-slate-400">Step-by-step problem solver, calculus tutor, and formula explainer</p>
          </div>
        </div>
      </div>

      {/* Preset Suggestions Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setPrompt(p.query);
              handleSolve(p.query);
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs text-cyan-300 font-medium border border-white/10 transition-all shrink-0 flex items-center gap-1 active:scale-95"
          >
            <Lightbulb className="w-3 h-3 text-amber-400" />
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Query Input Box */}
      <div className="flex flex-col gap-2">
        <div className="relative">
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                handleSolve();
              }
            }}
            placeholder="Type any math question, equation, or calculus problem (e.g., 'Solve 2x^2 + 5x - 3 = 0', 'Explain Taylor series expansion')..."
            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-3.5 text-sm font-sans text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
          />
          <button
            onClick={() => handleSolve()}
            disabled={loading || !prompt.trim()}
            className="absolute bottom-3 right-3 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 fill-slate-950" />}
            <span>{loading ? 'Analyzing...' : 'Ask AI'}</span>
          </button>
        </div>
        <span className="text-[11px] text-slate-500 text-right">Press Ctrl + Enter to submit</span>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-sans">
          <strong>AI Error:</strong> {error}
        </div>
      )}

      {/* AI Response Output Card */}
      {response && (
        <div className="flex flex-col gap-3 bg-slate-900/80 p-4 rounded-2xl border border-cyan-500/30 animate-fade-in relative">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              AI Explanation & Steps
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 border border-white/10 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="text-sm font-sans text-slate-200 leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-[400px] overflow-y-auto scrollbar-thin">
            {response}
          </div>
        </div>
      )}
    </div>
  );
};
