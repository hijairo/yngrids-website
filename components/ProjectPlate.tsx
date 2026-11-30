import type { Project } from "@/lib/projects";

export function ProjectPlate({ project }: { project: Project }) {
  const [ground, mid, ink] = project.palette;

  return (
    <div
      className="relative aspect-[5/4] overflow-hidden transition duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      style={{ backgroundColor: ground }}
      aria-hidden="true"
    >
      {project.motif === "arc" && (
        <>
          <div
            className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full"
            style={{ backgroundColor: mid }}
          />
          <div
            className="absolute top-8 right-10 bottom-8 w-px"
            style={{ backgroundColor: ink }}
          />
        </>
      )}
      {project.motif === "bars" && (
        <div className="absolute inset-0 flex flex-col justify-center gap-3 px-8">
          <span className="h-2 w-4/5" style={{ backgroundColor: ink }} />
          <span className="h-2 w-3/5" style={{ backgroundColor: mid }} />
          <span className="h-2 w-2/5" style={{ backgroundColor: ink }} />
          <span className="mt-4 h-px w-full" style={{ backgroundColor: ink }} />
        </div>
      )}
      {project.motif === "frame" && (
        <div
          className="absolute top-8 right-8 bottom-12 left-12 border"
          style={{ borderColor: ink }}
        >
          <div
            className="absolute right-0 bottom-0 h-16 w-24"
            style={{ backgroundColor: mid }}
          />
        </div>
      )}
      {project.motif === "rings" && (
        <div className="absolute inset-0 grid place-items-center">
          <div
            className="h-40 w-40 rounded-full border md:h-48 md:w-48"
            style={{ borderColor: ink }}
          />
          <div
            className="absolute h-24 w-24 rounded-full"
            style={{ backgroundColor: mid }}
          />
        </div>
      )}
      {project.motif === "grain" && (
        <>
          <div
            className="absolute -top-10 -right-6 h-[140%] w-24 rotate-12"
            style={{ backgroundColor: mid }}
          />
          <div
            className="absolute bottom-8 left-8 h-px w-24"
            style={{ backgroundColor: ink }}
          />
        </>
      )}
      {project.motif === "grid" && (
        <div className="absolute inset-6 grid grid-cols-2 gap-3">
          <div style={{ backgroundColor: ink }} />
          <div className="border" style={{ borderColor: ink }} />
          <div style={{ backgroundColor: mid }} />
          <div style={{ backgroundColor: ink }} />
        </div>
      )}
      <span
        className="absolute bottom-4 left-4 font-serif text-sm tracking-wide"
        style={{ color: ink }}
      >
        {project.index}
      </span>
    </div>
  );
}
