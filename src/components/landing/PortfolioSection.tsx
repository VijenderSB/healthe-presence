import { Building2, UtensilsCrossed, ShoppingBag, Dumbbell, GraduationCap, Rocket } from "lucide-react";

// NOTE: Illustrative sample concepts only — NOT real client work or advertisements.
// Used purely to visualise the kind of websites we design across sectors.
const projects = [
  {
    icon: Building2,
    sector: "Real Estate",
    name: "Skyline Residences",
    scope: "Website · Lead funnel",
    gradient: "from-sky-500 to-indigo-600",
  },
  {
    icon: UtensilsCrossed,
    sector: "Restaurants & Food",
    name: "The Copper Spoon",
    scope: "Website · Menu · Reservations",
    gradient: "from-amber-500 to-rose-600",
  },
  {
    icon: ShoppingBag,
    sector: "E-commerce & Retail",
    name: "Verde Living",
    scope: "Online store · Product SEO",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: Dumbbell,
    sector: "Fitness & Wellness",
    name: "PulseFit Studio",
    scope: "Website · Class booking",
    gradient: "from-violet-500 to-fuchsia-600",
  },
  {
    icon: GraduationCap,
    sector: "Education & EdTech",
    name: "BrightPath Academy",
    scope: "Admissions site · Content",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Rocket,
    sector: "Startups & SaaS",
    name: "FlowOps",
    scope: "Launch site · Demand gen",
    gradient: "from-orange-500 to-pink-600",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Websites That{" "}
            <span className="text-gradient">Work as Hard as You Do</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A glimpse of the kind of digital presence we build for businesses across every sector.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            >
              {/* Mock browser chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-muted border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-2 flex-1 truncate rounded-md bg-background/70 px-3 py-1 text-[11px] text-muted-foreground">
                  {/* .example is a reserved TLD (RFC 6761) — never resolves to a real site */}
                  {project.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.example
                </span>
              </div>

              {/* Gradient placeholder "screenshot" */}
              <div className={`relative aspect-[16/10] bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center text-white`}>
                <project.icon className="w-12 h-12 opacity-90 mb-3" />
                <span className="text-xl font-heading font-bold tracking-tight">{project.name}</span>
                <span className="absolute top-3 left-3 text-[11px] font-medium uppercase tracking-wide bg-white/20 rounded-full px-2.5 py-1 backdrop-blur-sm">
                  {project.sector}
                </span>
              </div>

              {/* Card footer */}
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-sm font-semibold text-foreground">{project.name}</span>
                <span className="text-xs text-muted-foreground">{project.scope}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground max-w-2xl mx-auto">
          Illustrative sample concepts shown to demonstrate our design range across industries — not
          advertisements for, or endorsements by, specific businesses.
        </p>
      </div>
    </section>
  );
};

export default PortfolioSection;
