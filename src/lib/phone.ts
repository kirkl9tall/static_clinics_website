/** "044 244 09 99" → "tel:+41442440999". Short and toll-free numbers stay as they are. */
export function telHref(phone: string): string {
  const digits = phone.replace(/\s/g, "");
  return /^0[1-79]\d{8}$/.test(digits) ? `tel:+41${digits.slice(1)}` : `tel:${digits}`;
}

/** "044 244 09 90" → "+41 44 244 09 90" */
export const intlPhone = (phone: string) => phone.replace(/^0/, "+41 ");
