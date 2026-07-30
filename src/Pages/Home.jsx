import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import ServiceCard from "../components/ServiceCard";
import FeatureSection from "../components/FeatureSection";
import Process from "../components/Process";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import GallerySection from "../components/GallerySection";
import ContactForm from "../components/ContactForm";
import CTA from "../components/CTA";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollToTop from "../components/ScrollToTop";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <ServiceCard />
      <FeatureSection />
      <Process />
      <Stats />
      <Testimonials />
      <FAQ />
      <GallerySection />
      <ContactForm />
      <CTA />
      <WhatsAppButton />
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default Home;