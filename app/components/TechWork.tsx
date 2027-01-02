import Footer from "./Footer";
import TechProjectList, { type ProjectItem } from "./TechProjectList";
import RevealLine from "./motion/RevealLine";

const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    title: "Taskscribe",
    description:
      "Turns meeting transcripts into assigned tasks with 90%+ accuracy, role-based dashboards, and deadline alerts.",
    stack: "Next.js · Tailwind CSS · MongoDB · Gemini API",
    github: "https://github.com/ayushhkkkk3585/Taskscribe",
    live: "https://taskscriber.vercel.app/",
  },
  {
    index: "02",
    title: "Psymoat",
    description:
      "Practice platform for psychology students with 500+ sessions and ShadCN analytics for 120+ users.",
    stack: "Next.js · Tailwind CSS · Flask · DynamoDB",
    live: "https://www.psymoat.in/",
  },
  {
    index: "03",
    title: "Impromptu",
    description:
      "Prompt manager with NextAuth sign-in and tag-based collections for saving and organizing AI prompts.",
    stack: "Next.js · Tailwind CSS · NextAuth · MongoDB",
    github: "https://github.com/ayushhkkkk3585/Prompter",
  },
  {
    index: "04",
    title: "SpecForge",
    description:
      "Elicitation bot that converts a brainstorming conversation or structured form into a complete Software Requirements Specification (SRS).",
    github: "https://github.com/ayushhkkkk3585/SpecForge---Smart-Elicitation-Bot",
  },
  {
    index: "05",
    title: "Arthea",
    description:
      "Guided art therapy web app focused on self-reflection, creative practice, and emotional awareness.",
    live: "https://arthea-woad.vercel.app/",
  },
];

export default function TechWork() {
  return (
    <>
      <main className="w-full bg-[#e1dcc3] px-5 pt-24 pb-16 text-[#211c17] md:px-12 md:pt-32 md:pb-20">
        <div className="mx-auto w-full max-w-5xl">
          {/* Header */}
          <header>
            <p className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#211c17]/55">
              Work / Tech
            </p>

            <h1 className="font-sans text-[46px] font-medium leading-[1.0] tracking-[-0.03em] text-[#211c17] sm:text-[62px] lg:text-[72px]">
              <RevealLine immediate delay={0.04} className="pb-2 -mb-2">
                Tech{" "}
                <span className="font-serif italic font-normal tracking-[-0.015em]">
                  Work
                </span>
              </RevealLine>
            </h1>

            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-[#211c17]/68 sm:text-[15px]">
              Web applications and engineering projects built independently and in teams.
            </p>
          </header>

          {/* Editorial Project Index */}
          <TechProjectList projects={PROJECTS} />
        </div>
      </main>

      <Footer />
    </>
  );
}
