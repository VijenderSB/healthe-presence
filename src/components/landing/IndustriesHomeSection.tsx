import { Link } from "react-router-dom";
import {
  Building2,
  GraduationCap,
  Plane,
  UtensilsCrossed,
  ShoppingBag,
  Dumbbell,
  Scale,
  Rocket,
  ArrowRight,
} from "lucide-react";

const industries = [
  { slug: "real-estate", icon: Building2, title: "Real Estate" },
  { slug: "education", icon: GraduationCap, title: "Education & EdTech" },
  { slug: "hospitality", icon: Plane, title: "Hospitality & Travel" },
  { slug: "restaurants", icon: UtensilsCrossed, title: "Restaurants & Food" },
  { slug: "ecommerce", icon: ShoppingBag, title: "E-commerce & Retail" },
  { slug: "fitness", icon: Dumbbell, title: "Fitness & Wellness" },
  { slug: "professional-services", icon: Scale, title: "Professional Services" },
  { slug: "startups", icon: Rocket, title: "Startups & SaaS" },
];

const IndustriesHomeSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Industries We Serve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Digital Presence for{" "}
            <span className="text-gradient">Every Sector</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Whatever your business, we build the website, search visibility and content it needs to
            grow. Explore the sectors we work with.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              to={`/industries#${industry.slug}`}
              className="group flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                <industry.icon className="w-7 h-7" />
              </div>
              <span className="text-sm font-semibold text-foreground">{industry.title}</span>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View all industries <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustriesHomeSection;
