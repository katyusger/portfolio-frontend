import { useState } from "react";
import { sendMessage } from "../services/api";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setErrorMsg("Please fill out both fields.");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    try {
      await sendMessage({
        name: form.name.trim(),
        message: form.message.trim()
      });
      setSubmitted(true);
      setForm({ name: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to connect to backend server. Is it running on port 5000?");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Page Title */}
      <div className="text-center space-y-4">
        <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">
          Connect
        </span>
        <h1 className="text-4xl md:text-5xl font-black font-outfit">
          Get In Touch
        </h1>
        <p className="text-gray-300 font-semibold max-w-lg mx-auto">
          Have an idea or a position to discuss? Send a direct message or connect through social links.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-12 items-start">
        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5 space-y-6"
        >
          <div className="glass-card rounded-[2rem] p-8 border border-white/10 space-y-6">
            <h3 className="text-2xl font-black text-white font-outfit">Contact Info</h3>
            
            {/* Email Card */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-xl">
                ✉️
              </div>
              <div>
                <h4 className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Email Me</h4>
                <p className="text-sm text-white font-semibold">
                  <a href="mailto:makobacatherine@gmail.com" className="hover:text-cyan-400 transition-colors">
                    makobacatherine@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xl">
                📞
              </div>
              <div>
                <h4 className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Call / Text</h4>
                <p className="text-sm text-white font-semibold">
                  <a href="tel:+255756949809" className="hover:text-cyan-400 transition-colors">
                    +255 756 949 809
                  </a>
                </p>
              </div>
            </div>

            {/* Resume CV Card */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-xl">
                📄
              </div>
              <div>
                <h4 className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Curriculum Vitae</h4>
                <p className="text-sm font-semibold">
                  <a href="/Catherine_Frank_CV.docx" download="Catherine_Frank_CV.docx" className="text-cyan-300 hover:text-cyan-100 hover:underline">
                    Download CV (One-Click)
                  </a>
                </p>
              </div>
            </div>

            {/* Location Card */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-xl">
                📍
              </div>
              <div>
                <h4 className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Location</h4>
                <p className="text-sm text-white font-semibold">Dar es Salaam, Tanzania</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Message Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-7"
        >
          <div className="glass-card rounded-[2rem] p-8 md:p-12 border border-white/10 relative overflow-hidden">
            {submitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-gray-950/95 backdrop-blur-md flex flex-col justify-center items-center text-center p-6 z-20"
              >
                <span className="text-6xl mb-4">🚀</span>
                <h3 className="text-2xl font-black text-white">Message Transmitted!</h3>
                <p className="text-sm text-gray-300 font-semibold mt-2">
                  Thank you for reaching out, Catherine will review your message shortly.
                </p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-black text-white font-outfit">Send a Message</h3>
              
              {errorMsg && (
                <div className="p-4 bg-red-950/30 border border-red-500/30 rounded-xl text-red-300 text-xs font-semibold">
                  ⚠️ {errorMsg}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 tracking-wider">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-5 py-3.5 bg-gray-900/60 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:outline-none rounded-xl text-white text-sm placeholder-gray-400 transition-all duration-300 font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-300 tracking-wider">Your Message</label>
                <textarea
                  rows="5"
                  placeholder="Enter details of your project or offer..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-5 py-3.5 bg-gray-900/60 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:outline-none rounded-xl text-white text-sm placeholder-gray-400 transition-all duration-300 resize-none font-semibold"
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-950 font-black text-sm rounded-xl transition duration-300 disabled:opacity-50"
              >
                {loading ? "Transmitting..." : "Send Message"}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
