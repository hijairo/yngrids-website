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

export function ProjectPlate({
  project,
  fill = false,
  enlargeOnHover = false,
}: {
  project: Project;
  fill?: boolean;
  enlargeOnHover?: boolean;
}) {
  return (
    <div
      className={`relative overflow-visible bg-transparent ${fill ? "aspect-[3/2]" : "w-full min-w-0"}`}
    >
      <div
        className={
          fill
            ? "pointer-events-none absolute left-1/2 top-1/2 z-0 w-full -translate-x-1/2 -translate-y-1/2"
            : "pointer-events-none relative left-1/2 z-0 w-full -translate-x-1/2 md:w-[min(130%,calc(100%+3.5rem))]"
        }
      >
        <Image
          src="/products/floral-background.png"
          alt=""
          width={1536}
          height={1024}
          aria-hidden
          style={floralEdgeFade}
          className="h-auto w-full object-contain mix-blend-darken"
          sizes={fill ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 55vw, 100vw"}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 z-10 w-[64%] -translate-x-1/2 -translate-y-1/2">
        <div data-product-photo className="relative aspect-square">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={`object-contain drop-shadow-[0_10px_18px_rgba(76,36,52,0.18)]${
              enlargeOnHover
                ? " origin-center motion-safe:transition-[scale] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/plate:scale-105 motion-safe:group-focus-visible/plate:scale-105 motion-safe:group-has-[:focus-visible]/plate:scale-105"
                : ""
            }`}
            sizes={fill ? "(min-width: 1024px) 34vw, 64vw" : "(min-width: 1024px) 26vw, 64vw"}
          />
        </div>
      </div>
    </div>
  );
}
