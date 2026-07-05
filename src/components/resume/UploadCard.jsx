import { FaCloudUploadAlt, FaFileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function UploadCard() {
  return (
    <section className="px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center text-center">

          <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-4xl">
            <FaCloudUploadAlt />
          </div>

          <h2 className="mt-6 text-3xl font-bold">
            Upload Your Resume
          </h2>

          <p className="mt-3 text-slate-400 max-w-xl">
            Upload your resume in PDF format or paste the text below.
            Our AI will analyze your resume and provide personalized
            feedback within seconds.
          </p>

          <label className="mt-8 cursor-pointer rounded-xl border border-cyan-500/40 px-6 py-4 hover:bg-cyan-500/10 transition">
            <FaFileAlt className="inline mr-2" />
            Choose PDF
            <input
              type="file"
              accept=".pdf"
              className="hidden"
            />
          </label>

          <div className="my-8 text-slate-500 font-semibold">
            OR
          </div>

          <textarea
            placeholder="Paste your resume here..."
            className="w-full h-56 rounded-2xl border border-white/10 bg-slate-900 p-5 outline-none focus:border-cyan-400 resize-none"
          />

          <button
            className="mt-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 font-semibold hover:scale-105 transition"
          >
            Analyze Resume
          </button>

        </div>
      </motion.div>
    </section>
  );
}