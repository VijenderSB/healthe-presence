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
      "Sell properties faster. High-converting project microsites, dominant local search presence and scroll-stopping listing content that turns browsers into buyers.",
    color: "bg-primary/10 text-primary",
  },
  {
    slug: "education",
    icon: GraduationCap,
    title: "Education & EdTech",
    description:
      "Fill every seat. Admissions-ready websites, top Google rankings for your courses and social content that wins the trust of students and parents alike.",
    color: "bg-accent/10 text-accent-foreground",
  },
  {
    slug: "hospitality",
    icon: Plane,
    title: "Hospitality & Travel",
    description:
      "Drive direct bookings and cut OTA commissions. Stunning websites, destination SEO and social media that makes travellers want to stay with you.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    slug: "restaurants",
    icon: UtensilsCrossed,
    title: "Restaurants & Food",
    description:
      "Pack your tables. Mouth-watering social content, flawless Google Business profiles and ordering links that turn hungry scrollers into loyal regulars.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    slug: "ecommerce",
    icon: ShoppingBag,
    title: "E-commerce & Retail",
    description:
      "Sell more, everywhere. Conversion-optimised stores, product SEO that ranks and high-performing creatives that turn clicks into checkouts.",
    color: "bg-primary/10 text-primary",
  },
  {
    slug: "fitness",
    icon: Dumbbell,
    title: "Fitness & Wellness",
    description:
      "Grow your membership. Bold branding, class-booking websites and social content that keeps your community motivated and your pipeline full.",
    color: "bg-accent/10 text-accent-foreground",
  },
  {
    slug: "professional-services",
    icon: Scale,
    title: "Professional Services",
    description:
      "Win high-value clients. Authority-building websites, SEO and thought-leadership content that positions your firm as the obvious choice.",
    color: "bg-secondary text-secondary-foreground",
  },
  {
    slug: "startups",
    icon: Rocket,
    title: "Startups & SaaS",
    description:
      "Launch loud and scale fast. Investor-ready websites, product SEO and demand-gen content that gets your startup the attention it deserves.",
    color: "bg-primary/10 text-primary",
  },
];

const capabilities = [
  { icon: Globe, title: "Website Design", desc: "Beautiful, lightning-fast websites engineered to convert." },
  { icon: Search, title: "SEO & Google", desc: "Rank at the top and own your market on search." },
  { icon: Users, title: "Social Media", desc: "Scroll-stopping content and communities that grow." },
  { icon: Palette, title: "Branding & Creatives", desc: "Unforgettable brands that stand out everywhere." },
  { icon: Video, title: "Video Production", desc: "Scroll-stopping video that gets watched and shared." },
  { icon: Megaphone, title: "Performance Marketing", desc: "High-ROI paid campaigns that drive real growth." },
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
        <title>Industries We Serve | Digital Marketing That Grows Your Business | Transess</title>
        <meta
          name="description"
          content="Transess builds standout digital presence for real estate, education, hospitality, restaurants, e-commerce, fitness, professional services and startups—websites, SEO, social media, branding and video that win attention and customers."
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
        title="Digital Presence That Makes Your Brand Impossible to Ignore"
        description="From real estate to restaurants, we build standout websites, rank you at the top of Google and turn social media into a growth engine—so your business wins attention, trust and customers."
        backgroundImage={heroServices}
        primaryCta={{ text: "Get Free Consultation", link: "/contact" }}
        secondaryCta={{ text: "View Our Work", link: "/case-studies" }}
      />

      {/* Healthcare focus note */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground">
              Healthcare is our specialty—but our growth playbook works everywhere. The same team
              that builds trusted medical brands brings that firepower to businesses across every
              sector, turning your digital presence into real growth.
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
              Everything You Need to Win Online
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              One powerhouse team, a complete digital toolkit—tailored to your industry and built to grow your business.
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
            Let's Make Your Brand the One Everyone Remembers
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Tell us about your business and we'll build a digital presence that gets you noticed, trusted and chosen.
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
