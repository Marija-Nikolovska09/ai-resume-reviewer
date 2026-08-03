import { motion } from "framer-motion";

export default function ATSGauge({ value = 91 }) {
  const radius = 70;
  const circumference = Math.PI * radius; // half circle

  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">

      <div className="relative w-40 h-24">

        <svg
          className="w-full h-full"
          viewBox="0 0 200 120"
        >

          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="14"
          />

          {/* Animated arc */}
          <motion.path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2 }}
          />

          {/* Gradient */}
          <defs>
            <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>

        </svg>

        {/* Center value */}
        <div className="absolute top-10 left-0 w-full text-center">
          <div className="text-2xl font-bold text-white">
            {value}%
          </div>
        </div>

      </div>

      <p className="mt-2 text-slate-400 text-sm">
        ATS Compatibility
      </p>

    </div>
  );
}