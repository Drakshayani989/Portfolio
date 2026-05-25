import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import CustomCursor from "./components/ui/CustomCursor";
import Footer from "./components/layout/Footer";
function App() {
 useEffect(() => {
  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return () => {
    lenis.destroy();
  };
}, []);

  return (
    <main className="bg-[#0F172A] text-[#F8FAFC] overflow-hidden">
      <Navbar />
     <div className="relative z-10">
     <Hero />
     <Skills />
     <Projects />
     <Contact />
     </div>
      <CustomCursor />
      <Footer />
    </main>
  );
}

export default App;