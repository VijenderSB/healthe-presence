import { Head } from "vite-react-ssg";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import IndustriesHomeSection from "@/components/landing/IndustriesHomeSection";
import CapabilitiesSection from "@/components/landing/CapabilitiesSection";
import PortfolioSection from "@/components/landing/PortfolioSection";
import WhyUsSection from "@/components/landing/WhyUsSection";
import HealthcareCallout from "@/components/landing/HealthcareCallout";
import LeadCaptureForm from "@/components/landing/LeadCaptureForm";
import Footer from "@/components/landing/Footer";
import { SITE_CONFIG } from "@/lib/constants";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Head>
        <title>Transess — Digital Marketing Agency for Every Industry | Websites, SEO &amp; Social</title>
        <meta name="description" content="Transess is a digital marketing agency building digital presence for businesses across every sector — websites, SEO, social media, branding and video — plus specialised, ethical NMC-compliant marketing for healthcare." />
        <meta name="keywords" content="digital marketing agency India, website design, SEO services, social media marketing, business website, real estate marketing, ecommerce marketing, restaurant marketing, startup marketing, healthcare marketing, Transess" />
        <link rel="canonical" href={SITE_CONFIG.BASE_URL} />
        <meta property="og:title" content="Transess — Digital Marketing Agency for Every Industry" />
        <meta property="og:description" content="Websites, SEO, social media, branding and video for businesses across every sector — plus specialised, ethical healthcare marketing." />
        <meta property="og:url" content={SITE_CONFIG.BASE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_CONFIG.BASE_URL}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Transess — Digital Marketing Agency for Every Industry" />
        <meta name="twitter:description" content="Digital presence for businesses across every sector, plus specialised healthcare marketing." />
        <meta name="twitter:image" content={`${SITE_CONFIG.BASE_URL}/og-image.png`} />
      </Head>
      <Navbar />
      <HeroSection />
      <IndustriesHomeSection />
      <CapabilitiesSection />
      <PortfolioSection />
      <WhyUsSection />
      <HealthcareCallout />
      <LeadCaptureForm />
      <Footer />
    </main>
  );
};

export default Index;
