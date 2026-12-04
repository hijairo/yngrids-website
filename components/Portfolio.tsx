import Link from "next/link";
import { ProjectPlate } from "@/components/ProjectPlate";
import { Reveal } from "@/components/Reveal";
import { productPath, projects } from "@/lib/projects";

/** Off-white used by the cursive-title ovals and the hero headline rectangle. */
const CIRCLE_FILL = "rgba(255, 253, 248, 0.42)";

type CardEdge = "top" | "right" | "bottom" | "left";

/** Diameter, which edge the flat side sits on, and where along that edge. */
type SemicircleMark = {
  edge: CardEdge;
  size: number;
  offset: string;
};

/**
 * Three semicircles per card. The flat diameter lies on a box edge and the
 * curve sits inside. Index picks a fixed arrangement so positions stay
 * stable across renders (no Math.random, which would mismatch hydration).
 */
const SEMICIRCLE_LAYOUTS: SemicircleMark[][] = [
  [
    { edge: "top", size: 148, offset: "8%" },
    { edge: "right", size: 112, offset: "36%" },
    { edge: "bottom", size: 84, offset: "34%" },
  ],
  [
    { edge: "left", size: 136, offset: "8%" },
    { edge: "bottom", size: 100, offset: "52%" },
    { edge: "right", size: 78, offset: "52%" },
  ],
  [
    { edge: "top", size: 92, offset: "56%" },
    { edge: "left", size: 154, offset: "40%" },
    { edge: "bottom", size: 118, offset: "10%" },
  ],
  [
    { edge: "right", size: 142, offset: "6%" },
    { edge: "top", size: 76, offset: "26%" },
    { edge: "left", size: 104, offset: "54%" },
  ],
  [
    { edge: "bottom", size: 160, offset: "18%" },
    { edge: "top", size: 108, offset: "46%" },
    { edge: "right", size: 88, offset: "24%" },
  ],
  [
    { edge: "left", size: 96, offset: "18%" },
    { edge: "right", size: 150, offset: "42%" },
    { edge: "top", size: 72, offset: "12%" },
  ],
  [
    { edge: "bottom", size: 90, offset: "58%" },
    { edge: "left", size: 124, offset: "4%" },
    { edge: "right", size: 108, offset: "14%" },
  ],
];

function semicircleStyle(mark: SemicircleMark): React.CSSProperties {
  const radius = mark.size / 2;
  const fill = { backgroundColor: CIRCLE_FILL };

  switch (mark.edge) {
    case "top":
      return {
        ...fill,
        width: mark.size,
        height: radius,
        top: 0,
        left: mark.offset,
        borderRadius: `0 0 ${radius}px ${radius}px`,
      };
    case "bottom":
      return {
        ...fill,
        width: mark.size,
        height: radius,
        bottom: 0,
        left: mark.offset,
        borderRadius: `${radius}px ${radius}px 0 0`,
      };
    case "left":
      return {
        ...fill,
        width: radius,
        height: mark.size,
        left: 0,
        top: mark.offset,
        borderRadius: `0 ${radius}px ${radius}px 0`,
      };
    case "right":
      return {
        ...fill,
        width: radius,
        height: mark.size,
        right: 0,
        top: mark.offset,
        borderRadius: `${radius}px 0 0 ${radius}px`,
      };
  }
}

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-24 px-5 pt-0 pb-14 md:scroll-mt-28 md:px-10 md:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8">
        {projects.map((project, index) => {
            const plateLeft = index % 2 === 1;
            const semicircles = SEMICIRCLE_LAYOUTS[index % SEMICIRCLE_LAYOUTS.length];
            return (
              <Reveal key={project.title}>
                <article className="group relative grid items-center gap-6 overflow-hidden rounded-sm border border-[#e7b4c4] bg-[#fde8ee] p-6 md:grid-cols-12 md:gap-10 md:p-8">
                  {semicircles.map((mark, markIndex) => (
                    <span
                      key={markIndex}
                      aria-hidden
                      className="pointer-events-none absolute z-0"
                      style={semicircleStyle(mark)}
                    />
                  ))}
                  <div className={plateLeft ? "relative z-10 md:col-span-6 md:col-start-7" : "relative z-10 md:col-span-6"}>
                    <h3 className="text-center font-script text-4xl sm:text-5xl">
                      <Link href={productPath(project.slug)} className="script-mark text-muted hover:text-clay">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-muted">{project.summary}</p>
                  </div>
                  <div
                    className={
                      plateLeft
                        ? "relative z-10 md:col-span-5 md:col-start-1 md:row-start-1"
                        : "relative z-10 md:col-span-5 md:col-start-8"
                    }
                  >
                    <Link href={productPath(project.slug)} aria-label={project.title} className="block">
                      <ProjectPlate project={project} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
      </div>
    </section>
  );
}
