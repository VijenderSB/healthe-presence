import { useState } from "react";
import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Smartphone,
  ShieldCheck,
  MessageCircle,
  Search,
  Palette,
  FileText,
  CalendarCheck,
  Megaphone,
  Server,
  Sparkles,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitLead } from "@/lib/submitLead";
import { SITE_CONFIG } from "@/lib/constants";
import { useCountdown, OFFER_VALUE, OFFER_SEATS } from "@/lib/offer";

const WHATSAPP = `https://wa.me/918447314061?text=${encodeURIComponent(
  "Hi, I'd like to claim the Year End Mega Offer free website for my business.",
)}`;

const SECTORS = [
  "Real Estate",
  "Education & EdTech",
  "Hospitality & Travel",
  "Restaurants & Food",
  "E-commerce & Retail",
  "Fitness & Wellness",
  "Professional Services",
  "Startups & SaaS",
  "Other",
];

const includes = [
  {
    icon: FileText,
    title: "Up to 10-page website",
    desc: "Home, About, Services, Contact—plus a dedicated page for each thing your business offers, written and designed for customers.",
  },
  {
    icon: Smartphone,
    title: "Fast & mobile-friendly",
    desc: "Looks perfect on every phone and loads in under 3 seconds—where most of your visitors will see it.",
  },
  {
    icon: ShieldCheck,
    title: "SSL security (HTTPS)",
    desc: "Your site runs on HTTPS, so enquiries stay secure and Google trusts your site.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & enquiry form",
    desc: "One-tap WhatsApp chat and an enquiry form, delivered straight to you.",
  },
  {
    icon: Search,
    title: "Basic SEO setup",
    desc: "Google indexing, meta tags and your Google Business Profile linked—so customers can find you.",
  },
  {
    icon: Palette,
    title: "Professional design",
    desc: "Clean, credible, on-brand design that builds trust from the first click.",
  },
];

const steps = [
  { n: "1", title: "Enrol now", desc: "Fill the 30-second form before the offer closes." },
  { n: "2", title: "We call you in 24 hrs", desc: "A specialist collects your details, logo, photos and preferences." },
  { n: "3", title: "We design & build", desc: "Your website is designed, written and reviewed with you." },
  { n: "4", title: "Live in 7 days", desc: "Your website goes live—customers can find you." },
];

const upgrades = [
  { icon: FileText, title: "Extra pages & content", desc: "Larger site? We build out every additional page and write the copy." },
  { icon: FileText, title: "Blog & SEO content", desc: "Regular articles that build authority and rankings over time." },
  { icon: CalendarCheck, title: "Online booking", desc: "Let customers book slots or appointments directly from your site." },
  { icon: Megaphone, title: "Google & Meta ads", desc: "Performance campaigns that bring in new enquiries and customers." },
  { icon: Palette, title: "Branding & creatives", desc: "Logo, brand system and social media creative packs." },
  { icon: Server, title: "Hosting, domain & upkeep", desc: "Secure hosting, domain purchase and ongoing maintenance." },
];

const faqs = [
  {
    q: "Is the website really free? What's the catch?",
    a: "Yes—the design and development are genuinely free during the Year End Mega Offer. The only costs you bear are the actual third-party charges for your domain name and server (hosting), roughly $100 annually. It's our introduction: once you see how we work, many businesses choose us for the things that grow them further (SEO, ads, branding). If you never buy anything else, you still keep a professional website.",
  },
  {
    q: "I already have a website. Can I still enrol?",
    a: "Absolutely. If your current site is old, slow or not bringing enquiries, we'll rebuild it into a modern, fast, mobile-first website—free—and handle the migration, keeping your domain and content.",
  },
  {
    q: "Who owns the website and content?",
    a: "You do. You keep full ownership of the website, your content and your domain. No lock-in.",
  },
  {
    q: "Which businesses is this offer for?",
    a: "This Year End Mega Offer is for MSME & SME businesses—real estate, education, hospitality, restaurants, e-commerce, fitness, professional services, startups and more.",
  },
  {
    q: "How long does it take to go live?",
    a: "Once you share your details and content, your website is typically designed, reviewed and live within 7 days.",
  },
];

const CountdownBoxes = () => {
  const { days, hours, minutes, seconds } = useCountdown();
  const units = [
    { label: "Days", value: days },
    { label: "Hrs", value: hours },
    { label: "Min", value: minutes },
    { label: "Sec", value: seconds },
  ];
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="min-w-[64px] sm:min-w-[76px] rounded-xl bg-background/90 border border-border px-3 py-2 text-center shadow-sm"
        >
          <div className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] sm:text-xs uppercase tracking-wide text-muted-foreground">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
};

const YearEndOffer = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    sector: "",
    message: "",
    botcheck: "",
  });

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast({
        title: "Please fill the required fields",
        description: "Name, email and phone are required.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await submitLead({
        name: form.name,
        email: form.email,
        phone: form.phone,
        clinic: form.business,
        service: form.sector,
        message: form.message,
        source: "Year End Mega Offer",
        botcheck: form.botcheck,
      });
      toast({
        title: "You're enrolled! 🎉",
        description: "We'll call you within 24 hours to start your free website.",
      });
      setForm({ name: "", business: "", email: "", phone: "", sector: "", message: "", botcheck: "" });
    } catch (error) {
      console.error("Year End Offer lead failed:", error);
      toast({
        title: "Something went wrong",
        description:
          error instanceof Error ? error.message : "Please try again, or message us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Head>
        <title>Year End Mega Offer: Free Website Development for MSME &amp; SME | Transess</title>
        <meta
          name="description"
          content={`Year End Mega Offer for MSMEs & SMEs: get a professional business website (worth ${OFFER_VALUE}) designed and built completely free, live in 7 days. Real estate, education, hospitality, retail, fitness, startups and more. Offer ends 31 December 2026.`}
        />
        <meta name="keywords" content="year end offer website, free website development, MSME website, SME website design, free business website India, small business website, ecommerce website offer, startup website" />
        <link rel="canonical" href={`${SITE_CONFIG.BASE_URL}/year-end-offer`} />
        <meta property="og:title" content="Year End Mega Offer: Free Website for MSME & SME | Transess" />
        <meta property="og:description" content="Free website development for MSMEs & SMEs. Designed, built and live in 7 days. Offer ends 31 December 2026." />
        <meta property="og:url" content={`${SITE_CONFIG.BASE_URL}/year-end-offer`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_CONFIG.BASE_URL}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Year End Mega Offer: Free Website for MSME & SME | Transess" />
      </Head>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 pb-16 bg-gradient-to-b from-foreground to-foreground/90 text-background overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" /> Year End — Mega Offer — Free Website
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
              Free Website Development for Your Business
              <span className="block text-primary mt-2">100% Free. Live in 7 Days.</span>
            </h1>
            <p className="text-lg md:text-xl text-background/80 mb-8">
              Year End Mega Offer for MSMEs &amp; SMEs: we design and build your business website
              completely free—worth {OFFER_VALUE}. Whether you have an old website or none at all.
              Pay only if you want optional upgrades.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto mb-8 text-left">
              {[
                "Up to 10-page professional website",
                "Fast, mobile-friendly design",
                "WhatsApp & enquiry form",
                "Basic SEO — get found on Google",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-background/90">{item}</span>
                </div>
              ))}
            </div>

            <div className="mb-4">
              <CountdownBoxes />
            </div>
            <p className="text-sm text-background/70 mb-8">Offer ends 31 December 2026</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cta" size="xl" asChild>
                <a href="#enrol">
                  Enrol for My FREE Website <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="bg-transparent border-background/30 text-background hover:bg-background/10"
                asChild
              >
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary font-medium">
              <Clock className="inline w-4 h-4 mr-1" />
              Year-end enrolment closes 31 December — {OFFER_SEATS} only.
            </p>

            <div className="mt-6 mx-auto max-w-xl flex items-start gap-3 rounded-lg border border-amber-400/50 bg-amber-400/10 px-4 py-3 text-left">
              <Server className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-100">
                <span className="font-semibold">Please note:</span> Domain name &amp; server (hosting)
                charges of <span className="font-semibold">$100 annually</span> are payable by you.
                These are actual third-party costs and are not included in the free website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enrol form */}
      <section id="enrol" className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Claim Your Free Website
              </h2>
              <p className="text-muted-foreground">
                Share a few details. Our specialist will reach out within 24 hours to get started.
              </p>
            </div>
            <div className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="botcheck"
                  value={form.botcheck}
                  onChange={update}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input name="name" placeholder="Your Name *" value={form.name} onChange={update} className="h-12" required />
                  <Input name="business" placeholder="Business Name" value={form.business} onChange={update} className="h-12" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input name="email" type="email" placeholder="Email Address *" value={form.email} onChange={update} className="h-12" required />
                  <Input name="phone" type="tel" placeholder="Phone Number *" value={form.phone} onChange={update} className="h-12" required />
                </div>
                <select
                  name="sector"
                  value={form.sector}
                  onChange={update}
                  className="w-full h-12 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select your sector…</option>
                  {SECTORS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <textarea
                  name="message"
                  placeholder="Tell us about your business (optional)"
                  value={form.message}
                  onChange={update}
                  rows={3}
                  className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <div className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3">
                  <Server className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <span className="font-semibold">Please note:</span> Domain name &amp; server
                    (hosting) charges of <span className="font-semibold">$100 annually</span> are
                    payable by you. These are actual third-party costs and are not included in the
                    free website.
                  </p>
                </div>
                <Button type="submit" variant="cta" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting…" : "Enrol for My FREE Website"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  100% confidential · No spam · No payment details required
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* For you either way */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-xl border border-border bg-card">
              <h3 className="text-2xl font-semibold text-foreground mb-3">I don't have a website</h3>
              <p className="text-muted-foreground mb-5">
                Customers search Google before they buy. Without a website, they choose your
                competitor. We build your professional online presence from scratch—free—and have
                you live in 7 days.
              </p>
              <ul className="space-y-2">
                {["Complete website, designed for you", "Your brand, photos, products & services", "Enquiries straight to your WhatsApp & phone"].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 rounded-xl border border-border bg-card">
              <h3 className="text-2xl font-semibold text-foreground mb-3">I already have a website</h3>
              <p className="text-muted-foreground mb-5">
                Old, slow or not bringing enquiries? We rebuild it into a modern, fast, mobile-first
                website that converts visitors into customers—free.
              </p>
              <ul className="space-y-2">
                {["Free redesign with a modern, converting layout", "We handle the migration for you", "Keep your domain, content & Google rankings"].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Worth X — free */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Worth {OFFER_VALUE} — yours free
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything Included, $0 to Pay
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Not a demo, not a trial. A complete, professional business website.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {includes.map((item) => (
              <div key={item.title} className="p-8 rounded-xl border border-border bg-card">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 steps */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Live in 4 Simple Steps</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-14 h-14 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {s.n}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why free */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Would We Do This for Free?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              No catch—just a straight answer. We believe that once you see how we work, many of you
              will want us for the things that actually grow a business: SEO, ads and branding. The
              free website is our introduction. If you never buy anything else, you still keep a
              professional website—and we're fine with that.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["No hidden charges", "No forced subscriptions", "Your content stays yours"].map((x) => (
                <span key={x} className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-primary" /> {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional upgrades */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Want More? Optional Paid Upgrades</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The free website is complete on its own. These add-ons are quoted individually—take
              them only if you want them.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upgrades.map((item) => (
              <div key={item.title} className="p-8 rounded-xl border border-border bg-card">
                <div className="w-12 h-12 bg-secondary text-secondary-foreground rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Honest Answers to Fair Questions</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-5">
                  <AccordionTrigger className="text-left text-foreground font-medium">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-gradient-to-b from-foreground/90 to-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-6">
            Year End Mega Offer — Closing Soon
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-2xl mx-auto">
            Your Customers Are Searching Right Now. Make Sure They Find You.
          </h2>
          <div className="my-8">
            <CountdownBoxes />
          </div>
          <p className="text-sm text-background/70 mb-8">Offer ends 31 December 2026</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl" asChild>
              <a href="#enrol">
                Enrol for My FREE Website <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-transparent border-background/30 text-background hover:bg-background/10"
              asChild
            >
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-background/70">
            {OFFER_SEATS} · Offer ends 31 December 2026 · No payment details required
          </p>
          <p className="mt-4 text-sm">
            <Link to="/industries" className="text-primary hover:underline">
              See the sectors we work with →
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default YearEndOffer;
