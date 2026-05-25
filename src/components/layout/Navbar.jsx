import { motion } from "framer-motion";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { useEffect, useState } from "react";

const Navbar = () => {
  const scrollProgress = useScrollPosition();
  
  // Scale and opacity based on scroll: 1 to 0.3 for full name, reverse for DK
  const fullNameScale = 1 - scrollProgress * 0.7; // 1 → 0.3
  const fullNameOpacity = 1 - scrollProgress * 1.2; // 1 → 0 (slightly earlier)
  const dkScale = scrollProgress; // 0 → 1
  const dkOpacity = Math.min(scrollProgress * 1.5, 1); // 0 → 1 (slightly earlier)

  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home", "skills", "projects", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the section with largest intersectionRatio that's > 0
        let best = null;
        entries.forEach((entry) => {
          if (!best || entry.intersectionRatio > best.intersectionRatio) {
            best = entry;
          }
        });
        if (best && best.isIntersecting) {
          setActive(best.target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0F172A]/70 border-b border-[#F8FAFC]/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Cinematic Branding - Full Name → DK Logo */}
        <div className="relative h-10 flex items-center">
          {/* Full Name - Scales down and fades */}
          <motion.div
            style={{
              scale: fullNameScale,
              opacity: fullNameOpacity,
              transformOrigin: "left center",
            }}
            className="absolute left-0 whitespace-nowrap"
          >
            <h1 className="text-xl font-black tracking-[-0.02em] text-white">
              DRAKSHAYANI
              <span className="text-[#38BDF8] ml-2">KINJARAPU</span>
            </h1>
          </motion.div>

          {/* DK Logo - Fades in and scales */}
          <motion.div
            style={{
              scale: dkScale,
              opacity: dkOpacity,
            }}
            className="absolute left-0"
          >
            <h1 className="text-2xl font-black tracking-widest text-white">
              <span className="text-[#38BDF8]">D</span>K
            </h1>
          </motion.div>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm text-[#F8FAFC]/80">
          <li>
            <a
              href="#home"
              onClick={(e) => handleNav(e, "home")}
              className={`transition hover:text-[#38BDF8] ${active === "home" ? "text-[#38BDF8] font-semibold" : ""}`}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#skills"
              onClick={(e) => handleNav(e, "skills")}
              className={`transition hover:text-[#38BDF8] ${active === "skills" ? "text-[#38BDF8] font-semibold" : ""}`}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              onClick={(e) => handleNav(e, "projects")}
              className={`transition hover:text-[#38BDF8] ${active === "projects" ? "text-[#38BDF8] font-semibold" : ""}`}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              onClick={(e) => handleNav(e, "contact")}
              className={`transition hover:text-[#38BDF8] ${active === "contact" ? "text-[#38BDF8] font-semibold" : ""}`}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;