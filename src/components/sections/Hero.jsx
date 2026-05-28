import { motion, useMotionValue, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse positions to 3D rotation coordinates
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="min-h-[85vh] flex items-center justify-center py-12 px-6 relative overflow-hidden">
      {/* Dynamic Background Blur Blobs */}
      <motion.div
        animate={{ 
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-10 w-80 h-80 bg-cyan-600/30 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{ 
          x: [0, -40, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-900/30 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-6xl w-full mx-auto grid lg:grid-cols-12 gap-12 items-center z-10">
        {/* Text Area */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <span className="inline-block px-4 py-1.5 bg-cyan-950/50 border border-cyan-500/30 rounded-full text-xs font-black text-cyan-400 uppercase tracking-widest">
            Available for Hire
          </span>
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
            Creative <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Data Scientist
            </span> <br />
            & Analyst
          </h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
            Hi, I'm <strong className="text-white font-semibold">Catherine Frank Makoba</strong>. I hold a Bachelor in Data Science and specialize in mining insights, modeling statistical analytics, and engineering data-driven solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a href="/Catherine_Frank_CV.docx" download="Catherine_Frank_CV.docx">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 211, 238, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-950 font-black rounded-xl text-md transition-all duration-300"
              >
                Download CV (One-Click)
              </motion.button>
            </a>
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.05, border: "1px solid rgba(6, 182, 212, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gray-950/60 border border-cyan-500/20 text-cyan-400 font-bold rounded-xl text-md backdrop-blur transition-all duration-300"
              >
                Explore My Work
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* 3D Interactive Card Area */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center perspective-1000"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-[360px] h-[460px] preserve-3d glass-card rounded-[2.5rem] p-8 relative flex flex-col justify-between cursor-grab active:cursor-grabbing"
          >
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-400/5 to-white/10 rounded-[2.5rem] pointer-events-none" />

            {/* Glowing borders */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-[2.5rem] opacity-20 blur group-hover:opacity-40 transition duration-1000 -z-10" />

            {/* Top of Card */}
            <div className="flex justify-between items-start preserve-3d" style={{ transform: "translateZ(30px)" }}>
              <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-2xl">
                📊
              </div>
              <span className="text-xs text-gray-400 font-black uppercase tracking-wider bg-gray-950/60 px-3 py-1 rounded-full border border-gray-800">
                DATA SCIENCE
              </span>
            </div>

            {/* Middle of Card: Avatar Graphic */}
            <div className="my-auto flex flex-col items-center preserve-3d" style={{ transform: "translateZ(50px)" }}>
              <div className="relative w-28 h-28 rounded-full border-2 border-cyan-400/50 flex items-center justify-center p-2 shadow-xl shadow-cyan-500/10">
                {/* Simulated glow avatar */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-4xl shadow-inner">
                  👩‍💻
                </div>
                {/* Floating tags around avatar */}
                <span className="absolute -top-1 -right-3 text-[10px] bg-teal-500 text-gray-950 font-black px-2 py-0.5 rounded-md">
                  Python
                </span>
                <span className="absolute -bottom-2 -left-3 text-[10px] bg-indigo-500 text-white font-black px-2 py-0.5 rounded-md">
                  Pandas
                </span>
              </div>
              <h3 className="mt-6 text-xl font-black text-white text-center">
                C. F. Makoba
              </h3>
              <p className="text-xs text-cyan-400 font-bold uppercase tracking-widest mt-1">
                Data Scientist & Analyst
              </p>
            </div>

            {/* Bottom of Card */}
            <div className="flex justify-between items-center pt-4 border-t border-cyan-500/10 preserve-3d" style={{ transform: "translateZ(20px)" }}>
              <span className="text-[11px] text-gray-400 font-bold">
                LOC: Dar es Salaam
              </span>
              <div className="flex space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[11px] text-green-400 font-bold">
                  Open to remote
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}