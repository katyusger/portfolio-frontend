import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!form.name || !form.message) {
      alert("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/messages", form);
      setSubmitted(true);
      setForm({ name: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      alert("Failed to send message. Please try again.");
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-black mb-4" style={{ color: "#E0F2FE" }}>
            Get In Touch
          </h2>
          <p className="text-lg font-bold" style={{ color: "#F5F5F5" }}>
            Have a project in mind? Let's work together and create something amazing!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glowing background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 blur-3xl rounded-3xl" />

          {/* Form container */}
          <div className="relative p-8 md:p-12 bg-gradient-to-br from-gray-700/80 to-gray-800/80 backdrop-blur-xl rounded-3xl border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/30">
            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm rounded-3xl z-50"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center"
                >
                  <div className="text-6xl mb-4">✅</div>
                  <p className="text-2xl font-black" style={{ color: "#E0F2FE" }}>Message Sent!</p>
                  <p className="mt-2 font-bold" style={{ color: "#F5F5F5" }}>Thanks for reaching out. I'll get back to you soon!</p>
                </motion.div>
              </motion.div>
            )}

            <div className="space-y-6">
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-700 border-2 border-cyan-400/70 rounded-xl placeholder-gray-300 focus:border-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-all duration-300 backdrop-blur font-bold"
                  style={{ color: "#FFFFFF" }}
                />
                <div className="absolute top-0 left-0 w-0 h-full bg-gradient-to-r from-cyan-400/40 to-transparent rounded-xl group-focus:w-full transition-all duration-300" />
              </motion.div>

              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <textarea
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows="6"
                  className="w-full px-6 py-4 bg-gray-700 border-2 border-cyan-400/70 rounded-xl placeholder-gray-300 focus:border-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-all duration-300 backdrop-blur resize-none font-bold"
                  style={{ color: "#FFFFFF" }}
                />
              </motion.div>

              <motion.button
                onClick={sendMessage}
                disabled={loading}
                whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(34, 211, 238, 1)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 px-6 bg-gradient-to-r from-cyan-400 to-cyan-300 text-gray-900 font-black rounded-xl shadow-lg hover:shadow-cyan-400/80 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}