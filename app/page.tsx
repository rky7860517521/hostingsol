import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
// import DomainSearch from "@/components/DomainSearch";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Footer />
    </>
  );
}