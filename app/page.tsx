import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TextFx from "@/components/TextFx";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Clients from "@/components/Clients";
import Why from "@/components/Why";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LayerType from "@/components/LayerType";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <TextFx />
        <Services />
        <Process />
        <Work />
        <Clients />
        <Why />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LayerType />
    </>
  );
}
