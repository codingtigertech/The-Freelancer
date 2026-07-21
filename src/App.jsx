import Header from "@/components/header/Header";
import Hero from "@/components/hero/Hero";
import CTA from "@/components/cta/CTA";
import Process from "@/components/process/Process";
import Services from "@/components/services/Services";
import Footer from "@/components/footer/Footer";
import WhyChoose from "@/components/whyChoose/WhyChoose";
import FAQ from "@/components/faq/FAQ";
import { Analytics } from "@vercel/analytics/react";

const App = () => {
  return (
    <div className="min-h-screen bg-background text-white overflow-x-hidden">
      <Header />

      <main className="pt-28">
        <Hero />
        <Services />
        <Process />
        <WhyChoose />
        <CTA />
        <FAQ />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
};

export default App;
