import Image from "next/image";
import type { Project } from "@/lib/projects";

const floralEdgeFade = {
  maskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 8%, black 90%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 8%, black 90%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "destination-in",
} as const;

export function ProjectPlate({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[4/5] overflow-visible bg-transparent">
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-full -translate-x-1/2 -translate-y-1/2 md:w-[min(130%,calc(100%+3.5rem))]">
        <Image
          src="/products/floral-background.png"
          alt=""
          width={1536}
          height={1024}
          aria-hidden
          style={floralEdgeFade}
          className="h-auto w-full object-contain mix-blend-darken"
          sizes="(min-width: 768px) 55vw, 100vw"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 z-10 w-[48%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative aspect-square">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-contain drop-shadow-[0_10px_18px_rgba(76,36,52,0.18)]"
            sizes="(min-width: 1024px) 18vw, 42vw"
          />
        </div>
      </div>
    </div>
  );
}
