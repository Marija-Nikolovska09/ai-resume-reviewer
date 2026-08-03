import { motion } from "framer-motion";
import { FaCheckCircle, FaExclamationTriangle, FaLightbulb } from "react-icons/fa";
import ScoreCircle from "./ScoreCircle";
import ATSGauge from "./ATSGauge";
import LoadingState from "./LoadingState";
import { useState } from "react";

export default function Results({ loading, data }) {
   if (loading) {
        return <LoadingState />;
    }

    if (!data) {
        return null;
    }


 return (
  <section className="px-6 pb-24">
    <div className="mx-auto max-w-6xl">

      {loading ? (
        <LoadingState />
      ) : (
        <>
          {/* TOP GRID */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-6 lg:grid-cols-3"
          >
            

            {/* Score */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:scale-[1.02] transition flex flex-col items-center justify-center">
              <ScoreCircle value={data.score} />
            </div>

            {/* ATS */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:scale-[1.02] transition flex flex-col items-center justify-center">
              <ATSGauge value={data.ats} />
            </div>

            {/* Summary */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:scale-[1.02] transition">
              <h3 className="text-xl font-semibold">AI Summary</h3>
              <p className="mt-4 text-slate-400">
                {data.summary}
              </p>
            </div>
          </motion.div>

          {/* BOTTOM GRID */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">

            {/* Strengths */}
            <div className="rounded-3xl bg-green-500/10 p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-green-400">
                <FaCheckCircle />
                Strengths
              </h3>
              <ul className="mt-4 space-y-3">
                {data.strengths.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Missing */}
            <div className="rounded-3xl bg-red-500/10 p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-red-400">
                <FaExclamationTriangle />
                Missing Skills
              </h3>
              <ul className="mt-4 space-y-3">
                {data.missing.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Suggestions */}
            <div className="rounded-3xl bg-cyan-500/10 p-6">
              <h3 className="flex items-center gap-2 text-xl font-bold text-cyan-400">
                <FaLightbulb />
                Suggestions
              </h3>
              <ul className="mt-4 space-y-3">
                {data.suggestions.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

          </div>
        </>
      )}

    </div>
  </section>
);
}