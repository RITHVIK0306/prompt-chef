/**
 * Robust utility to parse and scale ingredient line quantities in recipes.
 * Handles mixed numbers, fractions, decimals, integers, and metric parentheses.
 */

function parseFraction(str: string): number {
  const parts = str.split('/');
  if (parts.length === 2) {
    const num = parseInt(parts[0], 10);
    const den = parseInt(parts[1], 10);
    if (!isNaN(num) && !isNaN(den) && den !== 0) {
      return num / den;
    }
  }
  return 0;
}

function parseQuantity(str: string): number {
  const cleaned = str.trim().replace(/-/g, ' '); // handle "1-1/2" as "1 1/2"
  
  // 1. Mixed number like "1 1/2"
  if (cleaned.includes(' ')) {
    const parts = cleaned.split(/\s+/);
    if (parts.length === 2) {
      const whole = parseInt(parts[0], 10);
      const frac = parseFraction(parts[1]);
      if (!isNaN(whole) && frac > 0) {
        return whole + frac;
      }
    }
  }

  // 2. Fraction like "1/2"
  if (cleaned.includes('/')) {
    return parseFraction(cleaned);
  }

  // 3. Decimal or standard integer
  const val = parseFloat(cleaned);
  return isNaN(val) ? 0 : val;
}

function getClosestFraction(decimal: number): string | null {
  const tolerances = [
    { frac: '1/8', val: 0.125 },
    { frac: '1/4', val: 0.25 },
    { frac: '1/3', val: 0.333 },
    { frac: '3/8', val: 0.375 },
    { frac: '1/2', val: 0.5 },
    { frac: '5/8', val: 0.625 },
    { frac: '2/3', val: 0.666 },
    { frac: '3/4', val: 0.75 },
    { frac: '7/8', val: 0.875 },
  ];

  for (const t of tolerances) {
    if (Math.abs(decimal - t.val) < 0.05) {
      return t.frac;
    }
  }

  return null;
}

function formatQuantity(num: number): string {
  // If close to integer
  if (Math.abs(num - Math.round(num)) < 0.01) {
    return Math.round(num).toString();
  }

  const whole = Math.floor(num);
  const decimal = num - whole;

  const closestFrac = getClosestFraction(decimal);
  if (closestFrac) {
    if (whole === 0) {
      return closestFrac;
    }
    return `${whole} ${closestFrac}`;
  }

  // Fallback to 2 decimals
  return parseFloat(num.toFixed(2)).toString();
}

export function scaleIngredient(
  line: string,
  originalServings: number,
  targetServings: number
): string {
  if (originalServings === targetServings || originalServings <= 0 || targetServings <= 0) {
    return line;
  }
  const ratio = targetServings / originalServings;

  // 1. Matches mixed numbers, fractions, decimals, or integers at the very beginning of the string.
  const leadingQtyRegex = /^(\d+\s+\d+\/\d+|\d+-\d+\/\d+|\d+\/\d+|\d+\.\d+|\d+)/;

  let scaledLine = line;

  const leadingMatch = line.match(leadingQtyRegex);
  if (leadingMatch) {
    const rawVal = leadingMatch[1];
    const value = parseQuantity(rawVal);
    if (value > 0) {
      const scaledVal = value * ratio;
      const formattedVal = formatQuantity(scaledVal);
      scaledLine = scaledLine.replace(rawVal, formattedVal);
    }
  }

  // 2. Metric weight in parentheses like "(340g)" or "(60g)" or "(140g)" or "(450g)"
  const metricRegex = /\((\d+)\s*(g|ml)\)/gi;
  scaledLine = scaledLine.replace(metricRegex, (match, valStr, unit) => {
    const val = parseFloat(valStr);
    if (!isNaN(val)) {
      const scaledVal = Math.round(val * ratio);
      return `(${scaledVal}${unit})`;
    }
    return match;
  });

  return scaledLine;
}
