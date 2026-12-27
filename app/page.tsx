import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import Experience from "./components/Experience";
import ProjectSection from "./components/ProjectSection";
import GoldenConnection from "./components/GoldenConnection";
import Credo from "./components/Credo";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-[#e1dcc3]">
      <Hero />
      <Credo />
      <Experience />
      <ProjectSection />
      {/* <Carousel /> */}
      {/* <GoldenConnection /> */}
      <Footer />
    </main>
  );
}
