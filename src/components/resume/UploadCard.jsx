import { useState } from "react";
import { FaCloudUploadAlt, FaFileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function UploadCard({
  resumeText,
  setResumeText,
  selectedFile,
  setSelectedFile,
  onAnalyze,
  loading,
}) {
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

          <h2 className="mt-6 text-3xl font-bold">Upload Your Resume</h2>

          <p className="mt-3 text-slate-400 max-w-xl">
            Upload your resume in PDF format or paste the text below. Our AI
            will analyze your resume and provide personalized feedback within
            seconds.
          </p>

          <label className="mt-8 cursor-pointer rounded-xl border border-cyan-500/40 px-6 py-4 hover:bg-cyan-500/10 transition">
            <FaFileAlt className="inline mr-2" />
            Choose PDF
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                if (e.target.files[0]) {
                  setSelectedFile(e.target.files[0]);
                }
              }}
            />
            {selectedFile && (
              <div className="mt-6 w-full rounded-2xl border border-green-500/20 bg-green-500/10 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-green-400">
                      ✅ Resume uploaded
                    </p>

                    <p className="text-sm text-slate-300 mt-1">
                      {selectedFile.name}
                    </p>
                  </div>

                  <p className="text-xs text-slate-400">
                    {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
            )}
          </label>

          <div className="my-8 text-slate-500 font-semibold">OR</div>

          <textarea
            placeholder="Paste your resume here..."
            className="w-full h-56 rounded-2xl border border-white/10 bg-slate-900 p-5 outline-none focus:border-cyan-400 resize-none"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
          {resumeText && selectedFile && (
            <div className="mt-3 flex items-center gap-2 text-sm text-cyan-400">
              ✨ Text extracted from your PDF. You can edit it before analysis.
            </div>
          )}
          <button
            disabled={loading}
            onClick={onAnalyze}
            className="mt-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 font-semibold hover:scale-105 transition"
          >
            <>
              {loading && (
                <svg
                  className="mr-2 h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-25"
                  />
                  <path
                    d="M22 12a10 10 0 0 1-10 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-75"
                  />
                </svg>
              )}

              {loading ? "AI is analyzing..." : "Analyze Resume"}
            </>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
