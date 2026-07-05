import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28 px-6">

      {/* Background Blur */}
      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-300">
            <FaRobot />
            AI Powered Resume Analysis
          </div>

          <h1 className="mt-8 text-6xl font-black leading-tight">

            Land More
            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Interviews
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-xl text-slate-400">

            Upload your resume and receive AI-powered
            feedback, ATS score, missing skills and
            personalized recommendations in seconds.

          </p>

        </motion.div>

      </div>

    </section>
  );
}