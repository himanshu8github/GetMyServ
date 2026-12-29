export const supportedCurrencies = [
  { code: "AED", name: "UAE dirham", symbol: "د.إ" },
  { code: "INR", name: "Indian rupee", symbol: "₹" },
  { code: "USD", name: "US dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British pound", symbol: "£" },
] as const;

export type CurrencyCode = (typeof supportedCurrencies)[number]["code"];
export const currencyCodes = supportedCurrencies.map(
  (currency) => currency.code,
);
