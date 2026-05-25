import HeroScene from "../three/HeroScene";
import { motion } from "framer-motion";
import { FaPaintBrush, FaLaptopCode } from "react-icons/fa";
import { AiOutlineRobot, AiOutlineAreaChart } from "react-icons/ai";
import { useScrollPosition } from "../../hooks/useScrollPosition";

const badgeItems = [
  { label: "Graphic Designer", icon: FaPaintBrush },
  { label: "Full Stack Developer", icon: FaLaptopCode },
  { label: "AI/ML", icon: AiOutlineRobot },
  { label: "Data Analytics", icon: AiOutlineAreaChart },
];

const Hero = () => {
  const scrollProgress = useScrollPosition();
  
  // Hero name fades as you scroll (for smooth navbar transition)
  const heroNameOpacity = 1 - scrollProgress;

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0F172A]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#38BDF8]/15 via-transparent to-transparent" />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.35, 0.75, 0.35],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
        className="absolute w-[500px] h-[500px] bg-[#38BDF8]/20 blur-[120px] rounded-full"
      />

      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ opacity: heroNameOpacity }}
        className="relative z-20 text-center px-6 max-w-6xl mx-auto"
      >
        <p className="uppercase tracking-[8px] text-[#38BDF8] text-xs md:text-sm mb-4 opacity-90">
          WELCOME TO MY DIGITAL UNIVERSE
        </p>

        <h1 className="text-5xl md:text-7xl xl:text-[7rem] font-black leading-[0.9] tracking-[-0.03em] text-white">
          DRAKSHAYANI
          <br />
          <span className="text-[#38BDF8] drop-shadow-[0_0_35px_rgba(56,189,248,0.35)]">
            KINJARAPU
          </span>
        </h1>

        <div className="mt-10 flex flex-wrap justify-center gap-4 xl:gap-6">
          {badgeItems.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.14, duration: 0.5, ease: "easeOut" }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="min-w-[11rem] sm:min-w-[12rem] px-5 py-3 rounded-[32px] border border-[#38BDF8]/20 bg-slate-900/40 backdrop-blur-xl shadow-[0_0_40px_rgba(56,189,248,0.14)] text-sm font-semibold tracking-[0.08em] text-[#F8FAFC] transition-all duration-300 hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/10"
              >
                <div className="flex items-center justify-center gap-3">
                  <Icon className="h-5 w-5 text-[#38BDF8]" />
                  <span>{badge.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* <p className="mt-8 text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed opacity-90">
          Premium AI-first portfolio design with a cinematic cyberpunk edge and glassmorphism polish.
        </p> */}
      </motion.div>
    </section>
  );
};

export default Hero;