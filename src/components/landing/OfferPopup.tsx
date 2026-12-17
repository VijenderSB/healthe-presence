import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle, Gift, Clock, Server } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitLead } from "@/lib/submitLead";
import { useShowBanner, useCountdown, OFFER_PATH, OFFER_SEATS } from "@/lib/offer";

const SESSION_KEY = "yeo_popup_seen";
const OPEN_DELAY_MS = 3500;

const OfferPopup = () => {
  const showOffer = useShowBanner();
  const countdown = useCountdown();
  const { toast } = useToast();

  const [open, setOpen] = useState(false); // closed on SSR + first client render (no hydration mismatch)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    clinic: "",
    botcheck: "", // honeypot
  });

  // Open once per session, after a short delay, only where the offer is active.
  useEffect(() => {
    if (!showOffer) {
      setOpen(false); // close if the user navigates to a non-offer route (e.g. medical pages)
      return;
    }
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    const timer = setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [showOffer]);

  const markSeen = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) markSeen();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast({
        title: "Please fill required fields",
        description: "Name, email and phone are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLead({ ...formData, source: "Year End Offer Popup" });
      markSeen();
      setIsSubmitted(true);
      toast({
        title: "You're in!",
        description: "Our team will contact you within 24 hours to start your free website.",
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description:
          error instanceof Error ? error.message : "Please try again, or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden gap-0">
        {/* Gradient header */}
        <div className="relative bg-gradient-primary px-6 pt-7 pb-6 text-center text-primary-foreground">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-foreground/20 mb-3">
            <Gift className="w-7 h-7" />
          </div>
          <DialogTitle className="text-2xl font-heading font-bold leading-tight text-primary-foreground">
            Get a FREE Website
          </DialogTitle>
          <DialogDescription className="text-primary-foreground/90 text-sm mt-1">
            Year End Mega Offer · 100% Free · Live in 7 Days
          </DialogDescription>

          {!countdown.expired && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-medium">
              <Clock className="w-4 h-4" />
              Ends in {countdown.days}d {countdown.hours}h {countdown.minutes}m
            </div>
          )}
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {isSubmitted ? (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                Request received!
              </h3>
              <p className="text-muted-foreground text-sm mb-5">
                Our team will reach out within 24 hours to kick off your free website.
              </p>
              <Button variant="outline" className="w-full" onClick={() => handleOpenChange(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              <p className="text-center text-sm text-muted-foreground mb-5">
                Reserve your spot — free website development for the{" "}
                <span className="font-semibold text-foreground">{OFFER_SEATS}</span>. Drop your
                details and we'll do the rest.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Honeypot */}
                <input
                  type="text"
                  name="botcheck"
                  value={formData.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <Input
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-11"
                  maxLength={100}
                  required
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleChange}
                  className="h-11"
                  maxLength={20}
                  required
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-11"
                  maxLength={255}
                  required
                />
                <Input
                  name="clinic"
                  placeholder="Business Name (optional)"
                  value={formData.clinic}
                  onChange={handleChange}
                  className="h-11"
                  maxLength={150}
                />

                <Button
                  type="submit"
                  variant="cta"
                  size="lg"
                  className="w-full group"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Claim My Free Website"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>

              <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5">
                <Server className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-snug">
                  <span className="font-semibold">Please note:</span> Domain name &amp; server charges
                  of <span className="font-semibold">$100 annually</span> are payable by you — actual
                  costs, not included in the free website.
                </p>
              </div>

              <div className="mt-4 text-center">
                <Link
                  to={OFFER_PATH}
                  onClick={() => handleOpenChange(false)}
                  className="text-sm text-primary font-medium hover:underline"
                >
                  See full offer details →
                </Link>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OfferPopup;
