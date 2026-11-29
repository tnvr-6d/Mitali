const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatNum(
  value: number,
  options?: { decimals?: number; useBanglaDigits?: boolean }
): string {
  const decimals = options?.decimals ?? 0;
  const useBn = options?.useBanglaDigits ?? true;
  const fixed = Number.isInteger(value) && decimals === 0
    ? String(value)
    : value.toFixed(decimals);
  return useBn ? toBanglaDigits(fixed) : fixed;
}

export function formatTaka(
  value: number,
  useBanglaDigits = true
): string {
  const formatted = Math.round(value).toLocaleString("en-US");
  return `৳${useBanglaDigits ? toBanglaDigits(formatted) : formatted}`;
}
