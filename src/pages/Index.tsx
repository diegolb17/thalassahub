import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import BusinessLines from "@/components/BusinessLines";
import About from "@/components/About";
import Events from "@/components/Events";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroCarousel />
      <WaveDivider />
      <BusinessLines />
      <WaveDivider variant="light" />
      <About />
      <WaveDivider />
      <Events />
      <WaveDivider variant="light" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
