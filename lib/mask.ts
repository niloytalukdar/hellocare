const BANGLA_TO_ASCII_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function toAsciiDigits(value: string): string {
  return value.replace(/[০-৯]/g, (digit) => BANGLA_TO_ASCII_DIGITS[digit] ?? digit);
}

/**
 * Masks a phone number so full numbers are never exposed in UI views.
 * Example: maskPhone("01712345678") => "017••••••78"
 */
export function maskPhone(phone: string | null | undefined): string {
  if (!phone || typeof phone !== 'string') {
    return '••• •••••• ••';
  }

  const trimmed = phone.trim();
  if (!trimmed) {
    return '••• •••••• ••';
  }

  let digits = toAsciiDigits(trimmed).replace(/\D/g, '');

  // Normalize +8801XXXXXXXXX or 8801XXXXXXXXX to local 01XXXXXXXXX
  if (digits.startsWith('8801') && digits.length === 13) {
    digits = digits.slice(2);
  }

  if (digits.length === 0) {
    return '••••••';
  }

  if (digits.length < 6) {
    if (digits.length === 1) {
      return '•';
    }
    return `${'•'.repeat(digits.length - 1)}${digits.slice(-1)}`;
  }

  const prefix = digits.slice(0, 3);
  const suffix = digits.slice(-2);
  const maskedLength = Math.max(6, digits.length - 5);
  return `${prefix}${'•'.repeat(maskedLength)}${suffix}`;
}
