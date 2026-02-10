import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";


import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Problems from "@/components/sections/Problems";
import Solutions from "@/components/sections/Solutions";
import DemoShowcase from "@/components/sections/DemoShowcase";
import BeforeAfter from "@/components/sections/BeforeAfter";
import CaseResults from "@/components/sections/CaseResults";
import Process from "@/components/sections/Process";
import Demos from "@/components/sections/Demos";
import Trust from "@/components/sections/Trust";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <WhatsAppFloat />

      <main className="pt-16">
        <Hero />
        <Clients />
        <Problems />
        <Solutions />
        <DemoShowcase />
        <BeforeAfter />
        <CaseResults />
        <Process />
        <Demos />
        <Trust />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
