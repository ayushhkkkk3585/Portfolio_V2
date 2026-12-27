import type { Metadata } from "next";
import TechWork from "@/app/components/TechWork";

export const metadata: Metadata = {
  title: "Tech Work — Ayush Khalate",
  description: "Engineering projects and technical work by Ayush Khalate.",
};

export default function TechWorkPage() {
  return <TechWork />;
}
