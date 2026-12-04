import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectPlate({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-transparent">
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-contain drop-shadow-[0_10px_18px_rgba(76,36,52,0.18)]"
        sizes="(min-width: 1024px) 40vw, 100vw"
      />
    </div>
  );
}
