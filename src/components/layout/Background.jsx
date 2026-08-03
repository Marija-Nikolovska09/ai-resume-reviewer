import { motion } from "framer-motion";

export default function Background({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* 🌌 Animated gradient blobs */}
      <motion.div
        className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[140px]"
        animate={{ x: [0, 100, 0], y: [0, 80, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-[140px]"
        animate={{ x: [0, -120, 0], y: [0, -80, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      {/* content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}