export type AngleUnit = 'DEG' | 'RAD';

export type DisplayNotation = 'AUTO' | 'FIXED' | 'SCI' | 'ENG';

export type AppTheme = 'dark-obsidian' | 'light-pearl' | 'midnight-cyber' | 'emerald-studio' | 'sunset-bronze';

export interface CalculatorSettings {
  theme: AppTheme;
  angleUnit: AngleUnit;
  precision: number; // 2 to 15
  thousandsSeparator: boolean;
  notation: DisplayNotation;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  animationsEnabled: boolean;
  autoCopyResult: boolean;
  implicitMultiplication: boolean;
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  angleUnit: AngleUnit;
  formattedResult?: string;
  isFavorite?: boolean;
}

export interface MemoryState {
  value: number;
  hasMemory: boolean;
  lastUpdated?: number;
}

export type CalcTabMode = 'scientific' | 'graphing' | 'equations' | 'finance' | 'converter' | 'programmer' | 'ai-assistant';

export interface KeyConfig {
  id: string;
  label: string;
  subLabel?: string;
  value: string;
  type: 'number' | 'operator' | 'function' | 'action' | 'memory' | 'constant' | 'trig';
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'warning' | 'ghost' | 'equal';
  shortcut?: string;
  tooltip?: string;
  action?: () => void;
  insertPattern?: string; // e.g. "sin("
}

export type UnitCategory = 'length' | 'mass' | 'temperature' | 'area' | 'volume' | 'speed' | 'data' | 'time';

export interface UnitDefinition {
  name: string;
  symbol: string;
  ratioToBase: number; // For relative to base unit (or custom fn for temp)
}
