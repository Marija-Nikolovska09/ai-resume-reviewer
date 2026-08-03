import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { motion } from "framer-motion";

export default function ScoreCircle({ value = 87 }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-44 h-44"
    >
      <CircularProgressbar
        value={value}
        text={`${value}`}
        strokeWidth={8}
        styles={buildStyles({
          pathColor: `#22d3ee`,
          textColor: "#fff",
          trailColor: "rgba(255,255,255,0.08)",
          textSize: "28px",
        })}
      />

      <p className="text-center mt-3 text-slate-400 text-sm">
        Resume Score
      </p>
    </motion.div>
  );
}