import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

const skills = [
  {
    title: "Frontend",
    icon: <FaReact />,
    tech: "React • Tailwind • Framer Motion",
  },
  {
    title: "Backend",
    icon: <FaNodeJs />,
    tech: "Node.js • Express • APIs",
  },
  {
    title: "AI / ML",
    icon: <FaPython />,
    tech: "Python • ML • Data Science",
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    tech: "MongoDB • SQL • Firebase",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-48 px-6 bg-[#0F172A] overflow-hidden">

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#38BDF8]/10 blur-[120px] rounded-full" />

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
            CORE TECHNOLOGIES
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-black">
            TECH ARSENAL
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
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
                scale: 1.03,
              }}
              className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden group"
            >

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-3xl" />

              {/* Icon */}
              <div className="relative z-10 text-5xl text-cyan-400 mb-6">
                {skill.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 text-2xl font-bold mb-4">
                {skill.title}
              </h3>

              {/* Tech */}
              <p className="relative z-10 text-gray-300 leading-relaxed">
                {skill.tech}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;