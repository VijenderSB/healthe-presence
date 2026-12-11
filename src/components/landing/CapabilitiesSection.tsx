import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Globe, Search, Smartphone, Palette, Video, Megaphone, Brain, ArrowRight } from "lucide-react";

const capabilities = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description: "Fast, mobile-first websites engineered to convert visitors into customers.",
  },
  {
    icon: Search,
    title: "SEO & Google Visibility",
    description: "Local and technical SEO that helps customers find you at the top of search.",
  },
  {
    icon: Smartphone,
    title: "Social Media Management",
    description: "Content and community management that grows your brand across platforms.",
  },
  {
    icon: Palette,
    title: "Branding & Creatives",
    description: "Logos, brand systems and marketing collateral that make you unmistakable.",
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Explainers, promos and short-form social video that gets watched and shared.",
  },
  {
    icon: Megaphone,
    title: "Performance Marketing",
    description: "Measurable Google & Meta campaigns that drive real enquiries and growth.",
  },
  {
    icon: Brain,
    title: "Generative Engine Optimization",
    description: "Get your business cited by ChatGPT, Google AI Overviews and Perplexity.",
  },
];

const CapabilitiesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-muted">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Everything You Need to{" "}
            <span className="text-gradient">Win Online</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            One team, a complete digital toolkit—tailored to your industry and built to grow your
            business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="group bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="cta" size="lg" className="group" asChild>
            <Link to="/contact">
              Get Your Custom Strategy
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
