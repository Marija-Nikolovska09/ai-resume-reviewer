import Hero from "../components/layout/Hero";
import UploadCard from "../components/resume/UploadCard";
import Results from "../components/resume/Results";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Hero />
      <UploadCard />
      <Results />
    </main>
  );
}