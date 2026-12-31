export type Currency = "NGN" | "USD" | "GBP";
export const CURRENCIES: Record<Currency, { symbol: string; min: number; max: number; label: string }> = {
  NGN: { symbol: "₦", min: 100, max: 10_000_000, label: "Nigerian naira" },
  USD: { symbol: "$", min: 1, max: 10_000, label: "US dollar" },
  GBP: { symbol: "£", min: 1, max: 10_000, label: "British pound" },
};
export const isCurrency = (v: unknown): v is Currency => v === "NGN" || v === "USD" || v === "GBP";
export function currencyForCountry(country?: string | null): Currency | null {
  if (!country) return null;
  const c = country.toUpperCase();
  if (c === "NG") return "NGN";
  if (c === "GB") return "GBP";
  if (c === "US") return "USD";
  return "USD";
}
export const formatMoney = (amount: number, currency: Currency) =>
  `${CURRENCIES[currency].symbol}${amount.toLocaleString(currency === "NGN" ? "en-NG" : currency === "GBP" ? "en-GB" : "en-US", { maximumFractionDigits: currency === "NGN" ? 0 : 2 })}`;
