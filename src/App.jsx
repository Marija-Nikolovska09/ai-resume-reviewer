import { useState } from "react";
import Hero from "./components/layout/Hero";
import UploadCard from "./components/resume/UploadCard";
import Results from "./components/resume/Results";
import Background from "./components/layout/Background";
import { analyzeResume } from "./utils/analyzeResume";
import { extractTextFromPDF } from "./utils/pdfReader";

export default function App() {

  const [resumeText, setResumeText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

const handleAnalyze = async () => {
  if (!resumeText && !selectedFile) {
    alert("Please upload a PDF or paste your resume.");
    return;
  }

  setLoading(true);

  try {
    let text = resumeText;

    if (selectedFile) {
      text = await extractTextFromPDF(selectedFile);
      setResumeText(text);
    }

    const result = analyzeResume(text);

    setTimeout(() => {
      setResults(result);
      setLoading(false);
    }, 2000);

  } catch (err) {
  console.error("FULL ERROR:", err);
  console.error(err.stack);

  alert(err.message);

  setLoading(false);
}
};

  return (
    <Background>

      <Hero />

      <UploadCard
        resumeText={resumeText}
        setResumeText={setResumeText}
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
        loading={loading}
        onAnalyze={handleAnalyze}
      />

      <Results
        loading={loading}
        data={results}
      />

    </Background>
  );
}