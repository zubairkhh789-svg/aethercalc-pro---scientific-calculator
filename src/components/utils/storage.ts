import { CalculatorSettings, HistoryItem, MemoryState } from '../types';

const SETTINGS_KEY = 'aethercalc_settings_v1';
const HISTORY_KEY = 'aethercalc_history_v1';
const MEMORY_KEY = 'aethercalc_memory_v1';

export const DEFAULT_SETTINGS: CalculatorSettings = {
  theme: 'dark-obsidian',
  angleUnit: 'DEG',
  precision: 8,
  thousandsSeparator: true,
  notation: 'AUTO',
  soundEnabled: true,
  vibrationEnabled: true,
  animationsEnabled: true,
  autoCopyResult: false,
  implicitMultiplication: true,
};

export function loadSettings(): CalculatorSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    console.error('Failed to load settings:', e);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: CalculatorSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function loadHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load history:', e);
    return [];
  }
}

export function saveHistory(history: HistoryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Keep max 100 history items
    const truncated = history.slice(0, 100);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(truncated));
  } catch (e) {
    console.error('Failed to save history:', e);
  }
}

export function loadMemory(): MemoryState {
  if (typeof window === 'undefined') return { value: 0, hasMemory: false };
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (!raw) return { value: 0, hasMemory: false };
    return JSON.parse(raw);
  } catch (e) {
    return { value: 0, hasMemory: false };
  }
}

export function saveMemory(memory: MemoryState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(memory));
  } catch (e) {
    console.error('Failed to save memory:', e);
  }
}
