import { useEffect } from "react";
import { Head } from "vite-react-ssg";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PageHero from "@/components/landing/PageHero";
import ConsultationFormBox from "@/components/landing/ConsultationFormBox";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Building2,
  GraduationCap,
  Plane,
  UtensilsCrossed,
  ShoppingBag,
  Dumbbell,
  Scale,
  Rocket,
  Globe,
  Search,
  Users,
  Palette,
  Video,
  Megaphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import heroServices from "@/assets/hero-services.jpg";
import { SITE_CONFIG } from "@/lib/constants";

export const industries = [
  {
    slug: "real-estate",
    icon: Building2,
    title: "Real Estate",
    description:
      "Digital presence for developers, brokers and property firms—project microsites, local SEO, lead-ready landing pages and social content that showcases listings clearly.",
    color: "bg-primary/10 text-primary",
  },
  {
    slug: "education",
    icon: GraduationCap,
    title: "Education & EdTech",
    description:
      "Websites, SEO and social media for schools, colleges, coaching institutes and EdTech platforms—admissions pages, course content and parent/student communication.",
    color: "bg-accent/10 text-accent-foreground",
  },
  {
    slug: "hospitality",
    icon: Plane,
    title: "Hospitality & Travel",
    description:
      "Booking-friendly websites, SEO and social media for hotels, resorts, tour operators and travel brands—destination content, galleries and direct-booking journeys.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    slug: "restaurants",
    icon: UtensilsCrossed,
    title: "Restaurants & Food",
    description:
      "Menus, ordering links, Google Business profiles and social content for restaurants, cafés and cloud kitchens—built to help diners find and choose you.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    slug: "ecommerce",
    icon: ShoppingBag,
    title: "E-commerce & Retail",
    description:
      "Store design, product SEO, performance creatives and social commerce for online and offline retail—clear product storytelling and a smooth path to purchase.",
    color: "bg-primary/10 text-primary",
  },
  {
    slug: "fitness",
    icon: Dumbbell,
    title: "Fitness & Wellness",
    description:
      "Websites, class schedules, SEO and social media for gyms, studios, trainers and wellness brands—membership pages and content that explains your programmes.",
    color: "bg-accent/10 text-accent-foreground",
  },
  {
    slug: "professional-services",
    icon: Scale,
    title: "Professional Services",
    description:
      "Credible digital presence for legal, financial, consulting and B2B firms—authority-building websites, SEO and content that communicates expertise accurately.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    slug: "startups",
    icon: Rocket,
    title: "Startups & SaaS",
    description:
      "Launch-ready websites, product SEO, content and social for startups and SaaS teams—clear positioning, feature storytelling and demand-generation foundations.",
    color: "bg-primary/10 text-primary",
  },
];

const capabilities = [
  { icon: Globe, title: "Website Design", desc: "Fast, mobile-responsive, SEO-ready websites." },
  { icon: Search, title: "SEO & Google", desc: "Local and technical SEO to improve visibility." },
  { icon: Users, title: "Social Media", desc: "Content and community management across platforms." },
  { icon: Palette, title: "Branding & Creatives", desc: "Logos, brand systems and marketing collateral." },
  { icon: Video, title: "Video Production", desc: "Explainers, promos and short-form social video." },
  { icon: Megaphone, title: "Performance Marketing", desc: "Measurable paid campaigns with transparent reporting." },
];

const Industries = () => {
  const location = useLocation();

  // Scroll to the anchored sector when arriving via a /industries#slug link.
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      // Delay lets the page paint before we scroll.
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [location.hash]);

  return (
    <main className="min-h-screen">
      <Head>
        <title>Industries We Serve | Digital Marketing for Business Across Sectors | Transess</title>
        <meta
          name="description"
          content="Beyond healthcare, Transess builds digital presence for real estate, education, hospitality, restaurants, e-commerce, fitness, professional services and startups—website design, SEO, social media, branding and video."
        />
        <meta
          name="keywords"
          content="digital marketing agency India, website design, SEO services, social media marketing, real estate marketing, education marketing, hospitality marketing, restaurant marketing, ecommerce marketing, startup marketing"
        />
        <link rel="canonical" href={`${SITE_CONFIG.BASE_URL}/industries`} />
        <meta property="og:title" content="Industries We Serve | Transess" />
        <meta property="og:description" content="Digital presence for businesses across sectors: websites, SEO, social media, branding and video." />
        <meta property="og:url" content={`${SITE_CONFIG.BASE_URL}/industries`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_CONFIG.BASE_URL}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Industries We Serve | Transess" />
        <meta name="twitter:description" content="Digital presence for businesses across sectors in India." />
      </Head>
      <Navbar />
      <Breadcrumbs items={[{ label: "Industries" }]} />

      <PageHero
        badge="Industries"
        title="Digital Presence for Businesses Across Sectors"
        description="Beyond our healthcare specialization, our team helps businesses in many sectors build a strong, credible digital presence—websites, SEO, social media, branding and video."
        backgroundImage={heroServices}
        primaryCta={{ text: "Get Free Consultation", link: "/contact" }}
        secondaryCta={{ text: "View Our Work", link: "/case-studies" }}
      />

      {/* Healthcare focus note */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground">
              Healthcare remains our core specialization. For sectors beyond medicine, the same
              digital marketing team brings its craft in web, search, social and content to help
              your business grow online.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <div
                key={industry.slug}
                id={industry.slug}
                className="group p-8 rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-xl scroll-mt-28"
              >
                <div className={`w-14 h-14 ${industry.color} rounded-xl flex items-center justify-center mb-6`}>
                  <industry.icon className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-3">{industry.title}</h2>
                <p className="text-muted-foreground">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do for every sector */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Do for Every Sector
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete digital toolkit, tailored to your industry and audience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((item) => (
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

      <ConsultationFormBox />

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Build Your Digital Presence?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Tell us about your business and we'll recommend the right approach for your sector.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" asChild>
              <Link to="/contact">Get Free Consultation</Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/services">Healthcare Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Industries;
