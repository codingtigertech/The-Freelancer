import Header from "@/components/header/Header";
import Hero from "@/components/hero/Hero";
import CTA from "@/components/cta/CTA";
import Process from "@/components/process/Process";
import Services from "@/components/services/Services";
import Footer from "@/components/footer/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-background text-white overflow-x-hidden">
      <Header />

      <main className="pt-28">
        <Hero />
        <Services/>
        <Process/>
        <CTA/>
      </main>

      <Footer/>
    </div>
  );
};

export default App;
