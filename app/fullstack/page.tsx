import type { Metadata } from "next";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { fullstackItems } from "@/lib/data";

export const metadata: Metadata = { title: "Full-Stack Applications | Hassan Abid" };

export default function FullStackPage() {
  return (
    <ProjectsExplorer
      title="Full-Stack Applications"
      searchLabel="Search full-stack apps..."
      layout="rows"
      items={fullstackItems}
      filters={[
        { label: "Node.js / Express", match: ["Node.js", "Express", "Express.js"] },
        { label: "Databases", match: ["PostgreSQL", "MongoDB"] },
      ]}
    />
  );
}
