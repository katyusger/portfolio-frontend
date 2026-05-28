import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projectsList = [
  {
    id: 1,
    title: "ML Customer Churn Predictor",
    category: "Data Science",
    description: "A supervised machine learning classification engine built using Scikit-Learn to analyze historical customer behavior and predict subscription cancellation risks.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Matplotlib", "Jupyter"],
    color: "from-cyan-500 to-blue-600",
    repoUrl: "https://github.com/katyusger",
  },
  {
    id: 2,
    title: "Financial Analytics Dashboard",
    category: "Data Analysis",
    description: "An interactive analytics application visualizing historical transaction logs, identifying anomalies, and forecasting future cashflows using Streamlit and Plotly.",
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "Statsmodels"],
    color: "from-purple-500 to-pink-600",
    repoUrl: "https://github.com/katyusger",
  },
  {
    id: 3,
    title: "NLP Sentiment Analyzer",
    category: "Data Science",
    description: "A deep learning neural network model trained on social media text feeds to categorize sentiments as positive, neutral, or negative.",
    tech: ["Python", "TensorFlow", "Keras", "NLTK", "Pandas"],
    color: "from-teal-500 to-emerald-600",
    repoUrl: "https://github.com/katyusger",
  },
  {
    id: 4,
    title: "SQL Data Warehouse Pipeline",
    category: "Data Analysis",
    description: "A clean ELT pipeline extracting raw CSV/JSON logs, normalizing tables, and loading them into a PostgreSQL warehouse using dbt and Apache Airflow.",
    tech: ["SQL", "PostgreSQL", "dbt", "Airflow", "Docker"],
    color: "from-orange-500 to-red-600",
    repoUrl: "https://github.com/katyusger",
  },
  {
    id: 5,
    title: "K-Means Client Segmenter",
    category: "Data Science",
    description: "An unsupervised clustering application classifying client bases into distinct cohorts based on purchasing habits and frequency.",
    tech: ["Python", "K-Means", "Scikit-Learn", "Seaborn", "NumPy"],
    color: "from-yellow-500 to-amber-600",
    repoUrl: "https://github.com/katyusger",
  },
  {
    id: 6,
    title: "Real-time Metrics Interface",
    category: "Software Engineering",
    description: "A responsive full-stack metrics collector consuming continuous socket feeds and rendering line charts and alerts.",
    tech: ["React.js", "Node.js", "Socket.io", "Tailwind CSS"],
    color: "from-blue-500 to-indigo-600",
    repoUrl: "https://github.com/katyusger",
  },
];

const categories = ["All", "Data Science", "Data Analysis", "Software Engineering"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsList.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
          Portfolio Catalog
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-outfit">
          Projects & Case Studies
        </h1>
        <p className="text-gray-300 font-semibold max-w-xl mx-auto">
          A curated collection of data systems, statistical models, and analytics dashboards aligned with my GitHub repository.
        </p>
      </div>

      {/* Filters Tag List */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-black transition-all duration-300 ${
              activeCategory === cat
                ? "bg-cyan-400 text-gray-950 shadow-lg shadow-cyan-400/30"
                : "bg-white/5 border border-white/10 text-gray-300 hover:border-cyan-400/50 hover:text-cyan-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid with Animations */}
      <motion.div 
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -8 }}
              className="group relative h-full flex"
            >
              {/* Card Outer Glow - Subtle, controlled opacity so glows don't overlap messy */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-15 blur-2xl rounded-3xl transition duration-500 -z-10`}
              />

              {/* Distinctive, independent Glass Card container */}
              <div className="w-full bg-slate-950/80 backdrop-blur-xl rounded-3xl p-7 border-2 border-white/5 group-hover:border-cyan-500/30 relative overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300">
                {/* Accent Line */}
                <div className={`absolute top-0 left-0 w-20 h-1 bg-gradient-to-r ${project.color}`} />

                <div className="space-y-4">
                  <span className="inline-block text-[9px] font-black uppercase tracking-widest text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                    {project.category}
                  </span>

                  <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition duration-200 font-outfit">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-bold px-2 py-0.5 rounded bg-gray-900 border border-white/5 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Redirect Link */}
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-400/80 to-teal-400/80 hover:from-cyan-400 hover:to-teal-400 text-gray-950 font-black text-xs rounded-xl shadow transition duration-300 flex items-center justify-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                      View on GitHub
                    </motion.button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
