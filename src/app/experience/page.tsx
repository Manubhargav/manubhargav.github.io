import type { Metadata } from "next";
import { CareerTimeline } from "@/components/career-timeline";

export const metadata: Metadata = {
  title: "Work Experience | Manu Srirangarajan",
  description: "A horizontal timeline of Manu Srirangarajan's education and engineering career, from VTU and UL to SDSU, Splunk, and Amazon.",
};

export default function ExperiencePage() {
  return (
    <main className="flex-1 overflow-x-clip">
      <CareerTimeline />
    </main>
  );
}
