import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          AI<span className="text-cyan-400">Lab</span>
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
          <li className="hover:text-cyan-400 transition">Home</li>
          <li className="hover:text-cyan-400 transition">About</li>
          <li className="hover:text-cyan-400 transition">Projects</li>
          <li className="hover:text-cyan-400 transition">Contact</li>
        </ul>

      </div>
    </motion.nav>
  );
};

export default Navbar;