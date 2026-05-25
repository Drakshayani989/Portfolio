import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="relative py-48 px-6 bg-[#0F172A] overflow-hidden">

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#38BDF8]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="uppercase tracking-[6px] text-cyan-400 text-sm">
           GET IN TOUCH
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-black">
            Let's Build the Future Together
          </h2>

          <p className="mt-6 text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Ready to collaborate on futuristic projects, AI systems,
            and next-generation digital experiences.
          </p>

        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-16 space-y-6"
        >

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl outline-none focus:border-cyan-400 transition"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl outline-none focus:border-cyan-400 transition"
          />

          {/* Message */}
          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl outline-none focus:border-cyan-400 transition resize-none"
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300 shadow-[0_0_40px_rgba(34,211,238,0.5)]"
          >
            Initiate Transmission
          </motion.button>

        </motion.form>
      </div>
    </section>
  );
};

export default Contact;