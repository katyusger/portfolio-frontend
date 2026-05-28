import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, user authentication, and real-time inventory management.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "AI Task Manager",
    description: "Intelligent task management app with AI-powered suggestions, voice input, and smart scheduling features.",
    tech: ["Vue.js", "Express", "PostgreSQL", "AI API"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Social Network App",
    description: "Real-time social platform with live notifications, messaging, and interactive user profiles with animations.",
    tech: ["React", "WebSocket", "Firebase", "Tailwind"],
    gradient: "from-orange-500 to-red-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black mb-12" style={{ color: "#E0F2FE" }}>
            Featured Projects
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -15 }}
              className="group relative h-full"
            >
              {/* Glowing background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-40 blur-3xl rounded-3xl transition-all duration-500`}
              />

              {/* Card */}
              <motion.div className="relative h-full p-8 bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-xl rounded-3xl border-2 border-cyan-400/80 group-hover:border-cyan-200/90 transition-all duration-300 shadow-2xl shadow-cyan-500/50 flex flex-col">
                {/* Top accent */}
                <div className={`absolute top-0 left-0 w-24 h-1 bg-gradient-to-r ${project.gradient} rounded-full`} />

                <h3 className="text-2xl font-black mb-3 mt-4" style={{ color: "#FFFFFF" }}>
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6 flex-grow font-bold" style={{ color: "#F5F5F5" }}>
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 bg-gray-700 border border-cyan-400/70 rounded-full font-black hover:bg-cyan-500/50 transition-colors duration-200"
                      style={{ color: "#F5F5F5" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 px-4 bg-gradient-to-r ${project.gradient} text-white font-black rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300`}
                >
                  View Project
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}