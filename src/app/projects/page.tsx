import type { Metadata } from "next";
import { ProjectsSection } from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore iDevX projects across Full-Stack Development, Cybersecurity, and AI & Innovation including ACET eVote, PrintXpress, L2-Unmasker, and AI House Design.",
};

export default function ProjectsPage() {
  return <ProjectsSection />;
}
