// Central Hotmart checkout. Every purchase button uses checkoutUrl().
export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/L108268270M?off=ymr6ub01";

const FORWARDED = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "src", "sck"] as const;

/** Builds the checkout URL, forwarding campaign params. Domain, path and `off` can never change. */
export function checkoutUrl(search = ""): string {
  const url = new URL(HOTMART_CHECKOUT_URL);
  const incoming = new URLSearchParams(search);
  for (const key of FORWARDED) {
    const value = incoming.get(key);
    if (value && value.length <= 200) url.searchParams.set(key, value);
  }
  url.searchParams.set("off", "ymr6ub01");
  return url.toString();
}
