import * as math from 'mathjs';
import { AngleUnit, DisplayNotation } from '../types';

export interface EvaluationResult {
  success: boolean;
  value?: number | math.BigNumber | string;
  formattedResult?: string;
  error?: string;
  isLivePreview?: boolean;
}

/**
 * Preprocesses string expression to normalize visual symbols to math.js expressions
 */
export function preprocessExpression(expr: string): string {
  if (!expr || expr.trim() === '') return '';

  let sanitized = expr;

  // Strip thousand separator commas from numbers (e.g. 1,000,000 -> 1000000)
  while (/(\d+),(\d+)/.test(sanitized)) {
    sanitized = sanitized.replace(/(\d+),(\d+)/g, '$1$2');
  }

  // Replace unicode and UI operators with standard mathematical operators
  sanitized = sanitized.replace(/×/g, '*');
  sanitized = sanitized.replace(/÷/g, '/');
  sanitized = sanitized.replace(/−/g, '-');
  sanitized = sanitized.replace(/π/g, 'pi');
  sanitized = sanitized.replace(/τ/g, '(2 * pi)');
  sanitized = sanitized.replace(/φ/g, '((1 + sqrt(5)) / 2)');
  sanitized = sanitized.replace(/√\(/g, 'sqrt(');
  sanitized = sanitized.replace(/√([0-9a-zA-Z_.]+)/g, 'sqrt($1)');
  sanitized = sanitized.replace(/³√\(/g, 'cbrt(');
  sanitized = sanitized.replace(/³√([0-9a-zA-Z_.]+)/g, 'cbrt($1)');
  sanitized = sanitized.replace(/10\^/g, '10^');
  sanitized = sanitized.replace(/e\^/g, 'exp');
  sanitized = sanitized.replace(/ln\(/g, 'log('); // mathjs 'log(x)' is natural log
  sanitized = sanitized.replace(/log10\(/g, 'log10(');
  sanitized = sanitized.replace(/log2\(/g, 'log2(');

  // Handle percentages: e.g., 50% -> (50 / 100)
  sanitized = sanitized.replace(/(\d+(\.\d+)?)%/g, '($1 / 100)');

  // Implicit multiplication inserts:
  // e.g. 2pi -> 2*pi, 3sqrt(4) -> 3*sqrt(4), 5(2) -> 5*(2), (2)(3) -> (2)*(3)
  sanitized = sanitized.replace(/(\d)\s*(pi|e|sqrt|cbrt|sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log|log10|log2|exp|\()/g, '$1 * $2');
  sanitized = sanitized.replace(/(\))\s*(\d|pi|e|sqrt|cbrt|sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log|log10|log2|exp|\()/g, '$1 * $2');
  sanitized = sanitized.replace(/(pi|e)\s*(\d|\()/g, '$1 * $2');

  return sanitized;
}

/**
 * Checks if brackets/parentheses are balanced and returns count difference
 */
export function getParenthesesStatus(expr: string): { openCount: number; closeCount: number; balanced: boolean } {
  let openCount = 0;
  let closeCount = 0;

  for (const char of expr) {
    if (char === '(') openCount++;
    if (char === ')') closeCount++;
  }

  return {
    openCount,
    closeCount,
    balanced: openCount === closeCount,
  };
}

/**
 * Auto-closes unclosed parentheses for complete live evaluation
 */
export function autoCloseParentheses(expr: string): string {
  const { openCount, closeCount } = getParenthesesStatus(expr);
  if (openCount > closeCount) {
    return expr + ')'.repeat(openCount - closeCount);
  }
  return expr;
}

/**
 * Formats numeric output with precision, thousands separators, and scientific notation
 */
export function formatResultNumber(
  val: number | string,
  precision: number = 8,
  useThousandsSeparator: boolean = true,
  notation: DisplayNotation = 'AUTO'
): string {
  if (typeof val === 'string') {
    if (isNaN(Number(val))) return val;
    val = Number(val);
  }

  if (isNaN(val)) return 'NaN';
  if (!isFinite(val)) return val > 0 ? 'Infinity' : '-Infinity';

  // Handle zero
  if (Math.abs(val) < 1e-15 && Math.abs(val) > 0) {
    val = 0;
  }

  const absVal = Math.abs(val);

  // Determine if forced or auto scientific notation is needed
  let isSci = notation === 'SCI';
  if (notation === 'AUTO') {
    if ((absVal > 0 && absVal < 1e-6) || absVal >= 1e12) {
      isSci = true;
    }
  }

  if (isSci) {
    return val.toExponential(Math.min(precision, 10)).replace('e+', 'e');
  }

  if (notation === 'ENG') {
    // Engineering notation (exponent multiple of 3)
    if (val === 0) return '0';
    const exp = Math.floor(Math.log10(absVal));
    const engExp = Math.floor(exp / 3) * 3;
    const mantissa = val / Math.pow(10, engExp);
    return `${mantissa.toFixed(Math.min(precision, 6))}e${engExp >= 0 ? '+' : ''}${engExp}`;
  }

  // Standard Decimal / Fixed
  // Round to requested precision to eliminate IEEE-754 floating precision noise
  let formatted = parseFloat(val.toPrecision(precision)).toString();

  // If number contains exponent from JS toString
  if (formatted.includes('e')) return formatted;

  if (useThousandsSeparator) {
    const parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  return formatted;
}

/**
 * Safe Math Evaluator using Math.js with angle unit support
 */
export function evaluateMathExpression(
  expression: string,
  angleUnit: AngleUnit = 'DEG',
  precision: number = 10,
  useThousandsSeparator: boolean = true,
  notation: DisplayNotation = 'AUTO',
  isLivePreview: boolean = false
): EvaluationResult {
  if (!expression || expression.trim() === '') {
    return { success: true, value: 0, formattedResult: '0', isLivePreview };
  }

  try {
    let processed = preprocessExpression(expression);

    // Auto close parentheses for calculation
    processed = autoCloseParentheses(processed);

    // Prepare evaluation scope based on angle mode (DEG vs RAD)
    const degToRad = (deg: number) => (deg * Math.PI) / 180;
    const radToDeg = (rad: number) => (rad * 180) / Math.PI;

    const customScope = {
      // Trigonometric functions override for Degree mode
      sin: (x: number) => (angleUnit === 'DEG' ? Math.sin(degToRad(x)) : Math.sin(x)),
      cos: (x: number) => (angleUnit === 'DEG' ? Math.cos(degToRad(x)) : Math.cos(x)),
      tan: (x: number) => {
        if (angleUnit === 'DEG') {
          const mod = Math.abs(x % 180);
          if (Math.abs(mod - 90) < 1e-12) {
            throw new Error('Undefined (tan of 90°)');
          }
          return Math.tan(degToRad(x));
        }
        return Math.tan(x);
      },
      asin: (x: number) => {
        if (x < -1 || x > 1) throw new Error('Domain Error (asin out of [-1, 1])');
        const res = Math.asin(x);
        return angleUnit === 'DEG' ? radToDeg(res) : res;
      },
      acos: (x: number) => {
        if (x < -1 || x > 1) throw new Error('Domain Error (acos out of [-1, 1])');
        const res = Math.acos(x);
        return angleUnit === 'DEG' ? radToDeg(res) : res;
      },
      atan: (x: number) => {
        const res = Math.atan(x);
        return angleUnit === 'DEG' ? radToDeg(res) : res;
      },
      sinh: Math.sinh,
      cosh: Math.cosh,
      tanh: Math.tanh,
      sec: (x: number) => {
        const cosVal = angleUnit === 'DEG' ? Math.cos(degToRad(x)) : Math.cos(x);
        if (Math.abs(cosVal) < 1e-14) throw new Error('Division by zero');
        return 1 / cosVal;
      },
      csc: (x: number) => {
        const sinVal = angleUnit === 'DEG' ? Math.sin(degToRad(x)) : Math.sin(x);
        if (Math.abs(sinVal) < 1e-14) throw new Error('Division by zero');
        return 1 / sinVal;
      },
      cot: (x: number) => {
        const tanVal = angleUnit === 'DEG' ? Math.tan(degToRad(x)) : Math.tan(x);
        if (Math.abs(tanVal) < 1e-14) throw new Error('Division by zero');
        return 1 / tanVal;
      },
      // Additional utilities
      rand: () => Math.random(),
      random: () => Math.random(),
      ln: (x: number) => {
        if (x <= 0) throw new Error('Domain Error (ln(x) x <= 0)');
        return Math.log(x);
      },
      log10: (x: number) => {
        if (x <= 0) throw new Error('Domain Error (log10(x) x <= 0)');
        return Math.log10(x);
      },
      log2: (x: number) => {
        if (x <= 0) throw new Error('Domain Error (log2(x) x <= 0)');
        return Math.log2(x);
      },
      log: (x: number, base?: number) => {
        if (x <= 0) throw new Error('Domain Error (log(x) x <= 0)');
        if (base !== undefined) {
          if (base <= 0 || base === 1) throw new Error('Invalid Base for Logarithm');
          return Math.log(x) / Math.log(base);
        }
        return Math.log(x); // Default natural log
      },
      fact: math.factorial,
      factorial: math.factorial,
      mod: (a: number, b: number) => a % b,
    };

    const rawResult = math.evaluate(processed, customScope);

    if (rawResult === undefined || rawResult === null) {
      return { success: false, error: 'Invalid expression', isLivePreview };
    }

    if (typeof rawResult === 'function') {
      return { success: false, error: 'Incomplete function', isLivePreview };
    }

    // Handle complex numbers if generated by mathjs
    let numericValue: number;
    if (typeof rawResult === 'object' && 're' in rawResult) {
      if (Math.abs((rawResult as { im: number }).im) < 1e-12) {
        numericValue = (rawResult as { re: number }).re;
      } else {
        const complexStr = `${(rawResult as { re: number }).re.toFixed(4)} + ${(rawResult as { im: number }).im.toFixed(4)}i`;
        return {
          success: true,
          value: complexStr,
          formattedResult: complexStr,
          isLivePreview,
        };
      }
    } else if (typeof rawResult === 'number') {
      numericValue = rawResult;
    } else {
      numericValue = Number(rawResult);
    }

    if (isNaN(numericValue)) {
      return { success: false, error: 'Undefined result (NaN)', isLivePreview };
    }

    if (!isFinite(numericValue)) {
      return { success: false, error: numericValue > 0 ? 'Infinity (Overflow)' : '-Infinity', isLivePreview };
    }

    const formatted = formatResultNumber(numericValue, precision, useThousandsSeparator, notation);

    return {
      success: true,
      value: numericValue,
      formattedResult: formatted,
      isLivePreview,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Syntax Error';

    // Simplify common math.js technical errors into user-friendly messages
    let friendlyError = 'Syntax Error';
    if (message.includes('Unexpected end of expression') || message.includes('Value expected')) {
      friendlyError = 'Incomplete Expression';
    } else if (message.includes('Division by zero')) {
      friendlyError = 'Cannot divide by zero';
    } else if (message.includes('Domain Error')) {
      friendlyError = message;
    } else if (message.includes('Undefined')) {
      friendlyError = message;
    } else if (message.includes('Parenthesis')) {
      friendlyError = 'Mismatched Parentheses';
    }

    return {
      success: false,
      error: friendlyError,
      isLivePreview,
    };
  }
}
