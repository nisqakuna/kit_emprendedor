import { CHECKOUT_URL } from "@/data/content";

type Fbq = (
  method: "track",
  eventName: "InitiateCheckout" | "Contact",
  data?: Record<string, string | number>,
) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

/** Query params forwarded to the checkout so attribution survives the click. */
const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
] as const;

/** Checkout URL plus any UTM/fbclid/gclid present on the current page. */
export function buildCheckoutUrl(): string {
  if (typeof window === "undefined") return CHECKOUT_URL;
  const current = new URLSearchParams(window.location.search);
  const url = new URL(CHECKOUT_URL);
  for (const key of ATTRIBUTION_PARAMS) {
    const value = current.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.href;
}

export function trackCheckout(): void {
  window.fbq?.("track", "InitiateCheckout", {
    value: 14.9,
    currency: "USD",
  });
}

export function trackContact(): void {
  window.fbq?.("track", "Contact");
}
