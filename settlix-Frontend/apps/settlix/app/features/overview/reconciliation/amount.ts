export function amount(currency: string | null, value: string | null) {
  return value == null ? "—" : [currency, value].filter(Boolean).join(" ");
}
