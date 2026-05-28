import { motion } from "framer-motion";

const skillsGrid = [
  {
    category: "Data Science & ML",
    icon: "📊",
    items: ["Python & R programming", "Scikit-Learn (Classification, Regression)", "TensorFlow & Keras (Deep Learning)", "Predictive Modeling & Statistical Inference", "Natural Language Processing (NLP)", "Cluster Analysis & K-Means"],
    color: "from-cyan-500/20 to-blue-500/20",
    border: "border-cyan-500/30",
  },
  {
    category: "Data Analysis & Visuals",
    icon: "📈",
    items: ["SQL (PostgreSQL, MySQL, Queries)", "Pandas & NumPy", "Tableau & Power BI Dashboards", "Data Mining & Cleaning", "Matplotlib & Seaborn visualization", "Advanced MS Excel & Data Wrangling"],
    color: "from-purple-500/20 to-indigo-500/20",
    border: "border-purple-500/30",
  },
  {
    category: "Web Engineering & Tools",
    icon: "⚙️",
    items: ["React.js & Tailwind CSS", "Node.js & Express API Development", "MongoDB & Mongoose", "Git version control & GitHub workflow", "REST API & Server Deployments", "UI/UX wireframing & prototyping"],
    color: "from-teal-500/20 to-emerald-500/20",
    border: "border-teal-500/30",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Intro Block */}
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 space-y-6"
        >
          <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
            Biography
          </span>
          <h1 className="text-4xl md:text-5xl font-black font-outfit">
            About Catherine Frank Makoba
          </h1>
          <p className="text-gray-300 font-medium leading-relaxed">
            I am currently pursuing a Bachelor in Data Science, with a primary focus and love for Data Analysis. I enjoy taking raw datasets, mining hidden patterns, performing statistical inference, and packaging those insights into rich interactive dashboards.
          </p>
          <p className="text-gray-300 font-medium leading-relaxed">
            Along this pathway, I have also attained strong software engineering skills. I believe that a great data scientist should not only perform mathematical analysis, but also possess the coding abilities to engineer full-stack web platforms to share those models with the world.
          </p>
          <div className="pt-2">
            <a href="/Catherine_Frank_CV.docx" download="Catherine_Frank_CV.docx">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-950 font-black rounded-xl text-sm"
              >
                Download CV (One-Click)
              </motion.button>
            </a>
          </div>
        </motion.div>

        {/* Visual Element / Profile mockup */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-5 flex justify-center"
        >
          <div className="w-full max-w-[340px] aspect-square rounded-[2.5rem] bg-gradient-to-tr from-cyan-500 to-indigo-600 p-1 shadow-2xl shadow-cyan-500/10 relative overflow-hidden group">
            <div className="w-full h-full rounded-[2.4rem] bg-gray-950 p-8 flex flex-col justify-between items-center text-center">
              <div className="text-8xl mt-4 animate-bounce">👩‍💻</div>
              <div>
                <h3 className="text-xl font-black text-white">C. F. Makoba</h3>
                <p className="text-xs text-cyan-400 font-bold mt-1 uppercase tracking-widest">
                  Dar es Salaam, Tanzania
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold px-3 py-1 rounded-full">
                  Data Science
                </span>
                <span className="text-[10px] bg-teal-500/10 border border-teal-500/30 text-teal-300 font-bold px-3 py-1 rounded-full">
                  Data Analysis
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skills Showcase */}
      <div className="space-y-8">
        <div className="text-center md:text-left space-y-2">
          <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
            Expertise
          </span>
          <h2 className="text-3xl font-black font-outfit">
            Technical Skill Set
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillsGrid.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-[2rem] bg-gradient-to-br ${skill.color} border ${skill.border} backdrop-blur-xl shadow-lg flex flex-col`}
            >
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl">{skill.icon}</span>
                <h3 className="text-lg font-black text-white font-outfit">{skill.category}</h3>
              </div>
              <ul className="space-y-2 flex-grow">
                {skill.items.map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300 font-semibold">
                    <span className="text-cyan-400 mr-2">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
