import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Stethoscope, ArrowRight, ShieldCheck } from "lucide-react";

const HealthcareCallout = () => {
  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 md:p-12">
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-5">
                <Stethoscope className="w-4 h-4" />
                Specialised Vertical
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
                Deep Expertise in Healthcare Marketing
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-6">
                Beyond general business, we specialise in ethical, NMC-compliant marketing for
                doctors, clinics and hospitals—factual, verifiable communication with no
                testimonials, ratings or exaggerated claims.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="secondary" size="lg" className="group" asChild>
                  <Link to="/services">
                    Healthcare Services
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  asChild
                >
                  <Link to="/specialties">Browse Specialties</Link>
                </Button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "NMC-Compliant", desc: "Ethical advertising by design" },
                { title: "Factual", desc: "No testimonials or ratings" },
                { title: "12+ Specialties", desc: "Tailored to each practice" },
                { title: "Transparent", desc: "Clear monthly reporting" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl bg-primary-foreground/10 p-5">
                  <div className="flex items-center gap-2 text-primary-foreground font-heading font-semibold mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    {item.title}
                  </div>
                  <p className="text-primary-foreground/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute top-0 right-0 w-72 h-72 bg-primary-foreground/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-56 h-56 bg-primary-foreground/5 rounded-full blur-2xl" />
        </div>
      </div>
    </section>
  );
};

export default HealthcareCallout;
