import { motion } from "framer-motion";

export default function LoadingState() {
  return (
    <div className="w-full flex flex-col items-center justify-center py-10">

      {/* Glass container */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-10 py-8 text-center">

        {/* Animated dots */}
        <div className="flex items-center justify-center gap-2">

          <motion.div
            className="w-3 h-3 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />

          <motion.div
            className="w-3 h-3 rounded-full bg-blue-400"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
          />

          <motion.div
            className="w-3 h-3 rounded-full bg-purple-400"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
          />

        </div>

        {/* Text */}
        <motion.p
          className="mt-4 text-slate-300 text-sm"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          AI is analyzing your resume...
        </motion.p>

        <p className="mt-2 text-slate-500 text-xs">
          Checking skills • ATS • experience • structure
        </p>

      </div>
    </div>
  );
}