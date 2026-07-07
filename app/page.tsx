import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import WhyUs from "@/components/sections/WhyUs";
import About from "@/components/sections/About";
import Programs from "@/components/sections/Programs";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyUs />
      <Programs />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}