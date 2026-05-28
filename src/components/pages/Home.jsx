import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Hero from "../sections/Hero";

const skillsTeaser = [
  { name: "Data Science & ML", icon: "📊", count: "Python, Scikit-Learn, TensorFlow" },
  { name: "Data Analysis", icon: "📈", count: "SQL, Pandas, NumPy, Statistics" },
  { name: "Business Intelligence", icon: "💡", count: "Tableau, Power BI, Excel" },
];

export default function Home() {
  return (
    <div className="space-y-24 pb-20">
      {/* 3D Hero Section */}
      <Hero />

      {/* About & Profile Teaser Section */}
      <section className="px-6 max-w-6xl mx-auto">
        <div className="glass-card rounded-[2rem] p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
          <div>
            <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
              My Profile
            </span>
            <h2 className="text-4xl font-black mt-2 mb-6 font-outfit">
              Crafting Digital Solutions
            </h2>
            <p className="text-gray-300 font-semibold leading-relaxed mb-6">
              I am currently undertaking a Bachelor in Data Science, with a deep-seated passion for data analysis and visual intelligence. While I thrive in building predictive models and exploring datasets, I have also developed full-stack engineering skills, enabling me to construct complete, scalable web frameworks to serve and showcase analytics.
            </p>
            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-950 font-black rounded-xl text-sm"
              >
                Learn More About Me
              </motion.button>
            </Link>
          </div>
          
          <div className="grid gap-4">
            {skillsTeaser.map((skill, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition duration-300 flex items-center space-x-4"
              >
                <div className="text-3xl">{skill.icon}</div>
                <div>
                  <h4 className="text-white font-bold">{skill.name}</h4>
                  <p className="text-xs text-gray-400 font-semibold">{skill.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Teaser Section */}
      <section className="px-6 max-w-6xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="text-4xl font-black font-outfit">
            Featured Projects Showcase
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          {/* Project 1 */}
          <div className="glass-card rounded-[2rem] p-8 flex flex-col justify-between h-[300px] border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-24 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500" />
            <div>
              <h3 className="text-2xl font-black text-white">Churn Prediction Model</h3>
              <p className="text-sm text-gray-300 font-semibold mt-3 leading-relaxed">
                A supervised machine learning classification engine built using Scikit-Learn to predict customer subscription cancellation behavior.
              </p>
            </div>
            <div className="flex justify-between items-center mt-6">
              <span className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10 text-cyan-300 font-bold">
                Python • ML • Pandas
              </span>
              <Link to="/projects" className="text-cyan-400 hover:text-cyan-300 font-black text-sm flex items-center gap-1 group-hover:translate-x-1 transition duration-200">
                View catalog <span>→</span>
              </Link>
            </div>
          </div>

          {/* Project 2 */}
          <div className="glass-card rounded-[2rem] p-8 flex flex-col justify-between h-[300px] border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
            <div>
              <h3 className="text-2xl font-black text-white">Financial Analytics Dashboard</h3>
              <p className="text-sm text-gray-300 font-semibold mt-3 leading-relaxed">
                An interactive dashboard visualizing transaction logs, identifying anomalies, and forecasting future cashflows using Streamlit and Plotly.
              </p>
            </div>
            <div className="flex justify-between items-center mt-6">
              <span className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10 text-cyan-300 font-bold">
                Python • Streamlit • Plotly
              </span>
              <Link to="/projects" className="text-cyan-400 hover:text-cyan-300 font-black text-sm flex items-center gap-1 group-hover:translate-x-1 transition duration-200">
                View catalog <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        <div>
          <Link to="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/15 rounded-xl hover:border-cyan-400/50 hover:bg-cyan-500/5 transition duration-300 text-cyan-400 font-bold text-sm"
            >
              Explore Full Projects Catalog
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Qualifications timeline teaser */}
      <section className="px-6 max-w-6xl mx-auto">
        <div className="glass-card rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-white/10">
          <div className="space-y-4">
            <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
              My Journey
            </span>
            <h2 className="text-3xl font-black font-outfit">
              Academic & Professional Qualifications
            </h2>
            <p className="text-gray-300 font-semibold max-w-xl">
              Currently undertaking a Bachelor in Data Science, backed by solid practical coding projects and certifications in advanced statistical algorithms, data mining, and visualization.
            </p>
          </div>
          <div>
            <Link to="/qualifications">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-indigo-500 text-white font-black rounded-xl text-sm"
              >
                View Qualifications Timeline
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
            Contact
          </span>
          <h2 className="text-4xl font-black font-outfit">
            Ready to Start a Project?
          </h2>
          <p className="text-gray-300 font-semibold max-w-lg mx-auto">
            Drop me a line! Whether you want to discuss a new product or just want to say hi, my inbox is always open.
          </p>
        </div>
        <div>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-950 font-black rounded-xl text-md"
            >
              Get In Touch Now
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
}