import React from 'react';
import { motion } from 'motion/react';
import { playSound, SoundType, triggerVibration } from '../utils/audio';

interface KeyButtonProps {
  label: React.ReactNode;
  subLabel?: string;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'function' | 'trig' | 'constant' | 'action' | 'equal' | 'danger';
  className?: string;
  soundType?: SoundType;
  soundEnabled?: boolean;
  vibrationEnabled?: boolean;
  shortcut?: string;
  title?: string;
  disabled?: boolean;
  active?: boolean;
}

export const KeyButton: React.FC<KeyButtonProps> = ({
  label,
  subLabel,
  onClick,
  variant = 'number',
  className = '',
  soundType,
  soundEnabled = true,
  vibrationEnabled = true,
  shortcut,
  title,
  disabled = false,
  active = false,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (disabled) return;

    // Determine sound effect type
    let st = soundType;
    if (!st) {
      if (variant === 'equal') st = 'equal';
      else if (variant === 'danger') st = 'clear';
      else if (variant === 'function' || variant === 'trig') st = 'function';
      else if (variant === 'operator') st = 'click';
      else st = 'click';
    }

    playSound(st, soundEnabled);
    triggerVibration(vibrationEnabled, variant === 'equal' ? [20, 10, 20] : 10);
    onClick();
  };

  // Base styling for glassmorphism keys
  let variantStyles = 'bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 border-white/10 hover:border-white/20';

  switch (variant) {
    case 'number':
      variantStyles =
        'bg-slate-900/70 hover:bg-slate-800/90 text-white font-medium border-white/10 shadow-sm hover:shadow-cyan-500/10 hover:border-cyan-500/30';
      break;
    case 'operator':
      variantStyles =
        'bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-200 font-semibold border-indigo-500/20 hover:border-indigo-400/40 shadow-sm';
      break;
    case 'function':
    case 'trig':
      variantStyles =
        'bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-200 font-medium border-cyan-500/20 hover:border-cyan-400/40';
      break;
    case 'constant':
      variantStyles =
        'bg-purple-950/40 hover:bg-purple-900/60 text-purple-200 font-medium border-purple-500/20 hover:border-purple-400/40';
      break;
    case 'action':
      variantStyles =
        'bg-slate-800/80 hover:bg-slate-700/90 text-slate-300 font-semibold border-slate-600/30';
      break;
    case 'equal':
      variantStyles =
        'bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 text-white font-bold border-cyan-400/30 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50';
      break;
    case 'danger':
      variantStyles =
        'bg-rose-950/50 hover:bg-rose-900/70 text-rose-200 font-semibold border-rose-500/30 hover:border-rose-400/50';
      break;
  }

  if (active) {
    variantStyles += ' ring-2 ring-cyan-400 bg-cyan-900/50';
  }

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.94 }}
      transition={{ duration: 0.08, ease: 'easeOut' }}
      onClick={handleClick}
      disabled={disabled}
      title={title || (shortcut ? `Shortcut: ${shortcut}` : undefined)}
      className={`relative group flex flex-col items-center justify-center p-3 sm:p-3.5 rounded-2xl border backdrop-blur-md transition-colors duration-150 select-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${variantStyles} ${className}`}
    >
      <span className="text-base sm:text-lg tracking-tight font-sans leading-none">{label}</span>
      {subLabel && <span className="text-[10px] text-slate-400 mt-0.5 font-sans leading-none">{subLabel}</span>}
      {shortcut && (
        <span className="absolute top-1 right-1.5 text-[8px] font-mono text-slate-500 group-hover:text-cyan-400/70 transition-colors hidden sm:block">
          {shortcut}
        </span>
      )}
    </motion.button>
  );
};
