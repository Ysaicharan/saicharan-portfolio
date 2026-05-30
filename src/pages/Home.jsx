import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Achievements from "../components/Achievements";
import CodingProfiles from "../components/CodingProfiles";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
//import FloatingTech from "../components/FloatingTech";

function Home() {
  return (
    <>
      <ScrollProgress />

      <main className="bg-slate-950 text-white min-h-screen">
        <Navbar />

        <Hero />

        <About />

        <Skills />

        <Experience />

        <Education />

        <Projects />

        <Certifications />

        <Achievements />

        <CodingProfiles />

        <Contact />

        <Footer />
      </main>
    </>
  );
}

export default Home;