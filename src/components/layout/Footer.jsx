const Footer = () => {
  return (
    <footer className="relative py-10 border-t border-[#F8FAFC]/10 bg-[#0F172A]">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

        <h2 className="text-xl font-bold">
          AI<span className="text-cyan-400">Lab</span>
        </h2>

        <p className="text-gray-400 text-sm">
          © 2026 Futuristic AI Research Command Center
        </p>

      </div>
    </footer>
  );
};

export default Footer;