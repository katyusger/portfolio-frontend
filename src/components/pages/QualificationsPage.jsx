import { motion } from "framer-motion";

const timelineItems = [
  {
    type: "work",
    period: "2024 - Present",
    title: "Contract Data Analyst",
    institution: "Freelance / Remote Consultations",
    description: "Cleaning and analyzing custom data sets, building interactive Tableau/Power BI reports, writing ETL scripts, and designing predictive models for business growth.",
    icon: "📊",
  },
  {
    type: "education",
    period: "2023 - Present",
    title: "Bachelor of Science in Data Science",
    institution: "University Level",
    description: "Undertaking core studies in mathematical statistics, data mining, relational database warehousing (SQL), machine learning algorithms, and visual storytelling.",
    icon: "🎓",
  },
  {
    type: "education",
    period: "2022 - 2023",
    title: "Data Analytics Professional Certificate",
    institution: "Google Career Certification",
    description: "Deep dive into statistical visualization, data preparation, SQL query optimization, and scripting with R and Python.",
    icon: "📈",
  },
  {
    type: "work",
    period: "2021 - 2022",
    title: "Junior Web Developer & Intern",
    institution: "Software Labs",
    description: "Developed mockups and responsive interfaces in React, integrated backend REST endpoints, and assisted in SQL database maintenance.",
    icon: "💻",
  },
];

export default function QualificationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      {/* Title */}
      <div className="text-center space-y-4">
        <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
          Timeline
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-outfit">
          Qualifications & Experience
        </h1>
        <p className="text-gray-300 font-semibold max-w-lg mx-auto">
          A chronologic layout of my education pathways and professional milestones.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-cyan-500/20 ml-4 md:ml-32 py-8 space-y-12">
        {timelineItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline node icon */}
            <div className="absolute -left-5 top-1.5 w-10 h-10 rounded-full bg-gray-950 border border-cyan-400/40 flex items-center justify-center text-lg shadow shadow-cyan-500/20">
              {item.icon}
            </div>

            {/* Left side year indicator for wider viewports */}
            <div className="hidden md:block absolute -left-36 top-3 text-right w-24">
              <span className="text-xs text-cyan-400 font-black tracking-wider bg-cyan-950/40 border border-cyan-500/20 px-2 py-1 rounded-full">
                {item.period}
              </span>
            </div>

            {/* Main Content Card */}
            <div className="glass-card rounded-[1.5rem] p-6 border border-white/10 space-y-3 relative hover:border-cyan-500/20 transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-black text-white font-outfit">
                  {item.title}
                </h3>
                {/* Year tag for mobile viewports */}
                <span className="md:hidden text-[10px] text-cyan-400 font-black bg-cyan-950/50 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                  {item.period}
                </span>
              </div>
              <h4 className="text-sm font-bold text-teal-400">
                {item.institution}
              </h4>
              <p className="text-xs text-gray-300 font-semibold leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
