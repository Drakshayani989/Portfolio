import HeroScene from "../three/HeroScene";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050816]">
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent" />

      {/* Glow */}
      {/* <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" /> */}
      <motion.div
     animate={{
    scale: [1, 1.2, 1],
    opacity: [0.4, 0.7, 0.4],
     }}
    transition={{
    duration: 4,
    repeat: Infinity,
    repeatType: "loop",
    ease: "easeInOut",
     }}
  className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"
/>
      {/* Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>
      {/* 3D Scene */}
      <div className="absolute inset-0">
      <HeroScene />
      </div>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1,  y: [0, -10, 0], }}
        transition={{ duration: 1 }}
        className="relative z-20 text-center px-6"
      >
        
        <p className="uppercase tracking-[6px] text-cyan-400 text-sm mb-4">
          FUTURISTIC AI RESEARCH SYSTEM
        </p>

        <h1 className="text-5xl md:text-8xl font-black leading-tight">
          AI Research
          <br />
          <span className="text-cyan-400">
            Command Center
          </span>
        </h1>

        <p className="mt-6 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Full Stack Developer • AI/ML Engineer • Data Analytics
        </p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_40px_rgba(34,211,238,0.5)]"
        >
          Explore System
        </motion.button>

      </motion.div>
    </section>
  );
};

export default Hero;