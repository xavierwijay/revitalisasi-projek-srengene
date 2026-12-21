import { whatsapp } from "../data/business";

const rupiah = new Intl.NumberFormat("id-ID");

export function formatIDR(amount: number) {
  return `Rp ${rupiah.format(amount)}`;
}

export function bookingURL(name: string, count: number, unitPrice: number) {
  const text = `Hi, I want to book ${name} for ${count} pax. Total: ${formatIDR(count * unitPrice)}`;
  return `${whatsapp}?text=${encodeURIComponent(text)}`;
}

// Preserve the compact advertised rate. Calculated totals always use formatIDR.
export function formatUnitPrice(amount: number) {
  return amount >= 1_000_000 ? `${amount / 1_000_000}jt` : `${amount / 1_000}K`;
}
