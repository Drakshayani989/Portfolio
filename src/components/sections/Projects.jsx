import { motion } from "framer-motion";

const projects = [
  {
    title: "MeetFlow AI",
    description:
      "AI-powered meeting assistant with transcription, summaries, and smart insights.",
    tech: "React • Node.js • OpenAI • MongoDB",
  },
  {
    title: "AI Analytics Dashboard",
    description:
      "Futuristic analytics dashboard with real-time charts and prediction systems.",
    tech: "React • Python • Machine Learning",
  },
  {
    title: "Neural Vision",
    description:
      "Computer vision project for object detection and intelligent tracking.",
    tech: "Python • OpenCV • Deep Learning",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-48 px-6 bg-[#0F172A] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#38BDF8]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 text-sm">
            ACTIVE PROJECTS
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-black">
            Project Nexus
          </h2>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden group"
            >

              {/* Top Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

              {/* Fake Preview */}
              <div className="h-56 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-b border-white/10 flex items-center justify-center">
                
                <div className="text-cyan-300 text-lg tracking-[4px] uppercase">
                  SYSTEM PREVIEW
                </div>

              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-3xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <p className="text-cyan-400 text-sm mb-8">
                  {project.tech}
                </p>

                {/* Buttons */}
                <div className="flex gap-4">

                  <button className="px-5 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300">
                    Live Demo
                  </button>

                  <button className="px-5 py-3 rounded-full border border-white/20 hover:border-cyan-400 transition duration-300">
                    GitHub
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;