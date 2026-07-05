import { motion } from "framer-motion";
import { FaCheckCircle, FaExclamationTriangle, FaLightbulb } from "react-icons/fa";

export default function Results() {
  const data = {
    score: 87,
    ats: 91,
    strengths: [
      "Strong React experience",
      "Laravel & REST APIs",
      "Clean project structure",
    ],
    missing: [
      "TypeScript",
      "Unit Testing",
      "Docker",
    ],
    suggestions: [
      "Add measurable achievements.",
      "Include GitHub links.",
      "Mention testing experience.",
    ],
  };

  return (
    <section className="px-6 pb-24">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-6 lg:grid-cols-3"
        >

          {/* Score */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <h3 className="text-xl font-semibold">Resume Score</h3>

            <div className="mt-6 text-6xl font-black text-cyan-400">
              {data.score}
            </div>

            <p className="mt-2 text-slate-400">
              Excellent
            </p>
          </div>

          {/* ATS */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <h3 className="text-xl font-semibold">ATS Compatibility</h3>

            <div className="mt-6 text-6xl font-black text-green-400">
              {data.ats}%
            </div>

            <p className="mt-2 text-slate-400">
              Ready for most ATS systems
            </p>
          </div>

          {/* Summary */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              AI Summary
            </h3>

            <p className="mt-4 text-slate-400">
              Your resume has a solid technical foundation.
              Adding measurable achievements and a few modern
              technologies will significantly improve your chances.
            </p>

          </div>

        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* Strengths */}

          <div className="rounded-3xl bg-green-500/10 p-6">

            <h3 className="flex items-center gap-2 text-xl font-bold text-green-400">
              <FaCheckCircle />
              Strengths
            </h3>

            <ul className="mt-4 space-y-3">

              {data.strengths.map((item) => (
                <li key={item}>
                  • {item}
                </li>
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
                <li key={item}>
                  • {item}
                </li>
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
                <li key={item}>
                  • {item}
                </li>
              ))}

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}