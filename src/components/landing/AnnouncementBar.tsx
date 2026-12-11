import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useShowBanner, useCountdown, OFFER_PATH } from "@/lib/offer";

/**
 * Site-wide Year End Mega Offer announcement bar.
 * Self-scoping: renders only on the homepage + Industries pages, and only
 * while the offer is active. Fixed at the very top (above the navbar); the
 * Navbar and homepage HeroSection read the same hook and shift down to match.
 */
const AnnouncementBar = () => {
  const show = useShowBanner();
  const { days, hours, minutes } = useCountdown();

  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-10 bg-foreground text-background">
      <Link
        to={OFFER_PATH}
        className="group flex h-full items-center justify-center gap-2 px-4 text-xs sm:text-sm font-medium"
      >
        <span aria-hidden="true">🎉</span>
        <span className="font-semibold">Year End Mega Offer:</span>
        <span className="hidden sm:inline">Free website development for your MSME / SME.</span>
        <span className="sm:hidden">Free MSME / SME website.</span>
        <span className="hidden md:inline text-background/70">
          Ends in {days}d {hours}h {minutes}m
        </span>
        <span className="inline-flex items-center gap-1 font-semibold underline-offset-2 group-hover:underline">
          Claim offer
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
};

export default AnnouncementBar;
