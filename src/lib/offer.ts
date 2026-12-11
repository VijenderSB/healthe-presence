// Year End — Mega Offer configuration + helpers.
// The offer targets NON-MEDICAL MSME / SME businesses only, so (unlike the
// medical pages) NMC advertising restrictions do not apply here.
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// End of day IST on 31 December 2026.
export const OFFER_DEADLINE = new Date("2026-12-31T23:59:59+05:30");
export const OFFER_PATH = "/year-end-offer";
export const OFFER_VALUE = "$500";
export const OFFER_SEATS = "first 50 businesses";

/** True while the promo is still running (build-time + runtime both honour it). */
export function isOfferActive(): boolean {
  return Date.now() < OFFER_DEADLINE.getTime();
}

/**
 * Whether the site-wide announcement bar should show.
 * Scoped to the homepage and the Industries (non-medical) pages only — never
 * on medical service/specialty/city pages, and not on the offer page itself.
 */
export function useShowBanner(): boolean {
  const { pathname } = useLocation();
  const onBannerRoute = pathname === "/" || pathname.startsWith("/industries");
  return onBannerRoute && isOfferActive();
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeCountdown(target: number): Countdown {
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const seconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    expired: false,
  };
}

/**
 * Live-ticking countdown to the given target (defaults to the offer deadline).
 * Starts from a deterministic zero state so the server-rendered HTML and the
 * client's first paint match (no hydration mismatch); the real values are
 * computed on the client right after mount and then tick every second.
 */
export function useCountdown(target: Date = OFFER_DEADLINE): Countdown {
  const [state, setState] = useState<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
  });

  useEffect(() => {
    const t = target.getTime();
    setState(computeCountdown(t)); // real values, client-only (after hydration)
    const id = setInterval(() => setState(computeCountdown(t)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return state;
}
