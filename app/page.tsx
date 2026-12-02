import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Ribbon from "@/components/Ribbon";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Ribbon />
        <Services />
        <Resume />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
