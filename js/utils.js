// Utility helpers shared across modules

/**
 * Parse a numeric input's current value safely.
 * Falls back to 0 when empty/invalid.
 */
export function parseNum(value) {
  const n = parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

/**
 * Round and format as money (two decimals).
 */
export function toMoney(n) {
  const v = Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  return v.toFixed(2);
}

/**
 * Core invoice calculator.
 * Returns all intermediate values for a given bid & fee model.
 */
export function calcInvoice(bid, premiumPct, handling, taxPct) {
  const premium = bid * (premiumPct / 100);
  const subtotal = bid + premium + handling;
  const tax = subtotal * (taxPct / 100);
  const total = subtotal + tax;
  return { bid, premium, handling, subtotal, tax, total };
}
