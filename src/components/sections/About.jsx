import { motion } from "framer-motion";

const skills = [
  {
    title: "Frontend",
    description: "React, Vue, Tailwind CSS",
    icon: "🎨",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Backend",
    description: "Node.js, Express, MongoDB",
    icon: "⚙️",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Design",
    description: "UI/UX, Figma, Animation",
    icon: "✨",
    color: "from-orange-500 to-red-500",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
  hover: {
    y: -10,
    transition: { duration: 0.3 },
  },
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black mb-12" style={{ color: "#E0F2FE" }}>
            About Me
          </h2>
          <p className="text-lg mb-12 max-w-2xl font-bold" style={{ color: "#F5F5F5" }}>
            I'm passionate about creating beautiful, functional digital experiences. With expertise in full-stack development and design, I bring ideas to life with modern technologies and creative solutions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover="hover"
              className="group relative"
            >
              {/* Glowing background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-30 blur-2xl rounded-3xl transition-all duration-300`}
              />

              {/* Card */}
              <motion.div className="relative p-8 bg-gradient-to-br from-gray-800 to-gray-900 backdrop-blur-xl rounded-3xl border-2 border-cyan-400/80 group-hover:border-cyan-200/90 transition-all duration-300 shadow-2xl shadow-cyan-500/50">
                <div className="text-6xl mb-4">{skill.icon}</div>
              <h3 className="text-2xl font-black mb-3" style={{ color: "#E0F2FE" }}>
                  {skill.title}
                </h3>
                <p className="text-sm leading-relaxed font-bold" style={{ color: "#F5F5F5" }}>
                  {skill.description}
                </p>

                {/* Animated border */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent w-0 group-hover:w-full transition-all duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}