import Navbar from "@/components/restaurant/Navbar";
import Hero from "@/components/restaurant/Hero";
import About from "@/components/restaurant/About";
import Menu from "@/components/restaurant/Menu";
import Location from "@/components/restaurant/Location";
import Footer from "@/components/restaurant/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Location />
      <Footer />
    </main>
  );
};

export default Index;
