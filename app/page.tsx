import Hero from "./components/Hero";
import Experience from "./components/Experience";
import ProjectSection from "./components/ProjectSection";
import Credo from "./components/Credo";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#e1dcc3]">
      <Hero />
      <Credo />
      <Experience />
      <ProjectSection />
      <Footer />
    </main>
  );
}
