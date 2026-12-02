import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { frontendItems } from "@/lib/data";

export const metadata: Metadata = { title: "Frontend Showcase | Hassan Abid" };

export default function FrontendPage() {
  return (
    <ProjectsExplorer
      title="Frontend Showcase"
      searchLabel="Search frontend works..."
      layout="grid"
      items={frontendItems}
      filters={[
        { label: "React / UI", match: ["React", "UI Component"] },
        { label: "Tailwind / CSS", match: ["Tailwind CSS", "HTML5 / CSS3"] },
      ]}
    />
  );
}
