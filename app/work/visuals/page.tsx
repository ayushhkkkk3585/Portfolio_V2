import type { Metadata } from "next";
import CreativeWork from "@/app/components/CreativeWork";

export const metadata: Metadata = {
  title: "Creative / Visuals — Ayush Khalate",
  description: "Creative direction, design, and visual work by Ayush Khalate.",
};

export default function CreativeWorkPage() {
  return <CreativeWork />;
}
