import Link from "next/link";
import { ProjectPlate } from "@/components/ProjectPlate";
import { Reveal } from "@/components/Reveal";
import { productPath, projects } from "@/lib/projects";

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-24 px-5 pt-0 pb-14 md:scroll-mt-28 md:px-10 md:pb-20">
      <div className="mx-auto max-w-7xl">
        {projects.map((project, index) => {
            const plateLeft = index % 2 === 1;
            return (
              <Reveal key={project.title}>
                <article
                  className={`group grid items-center gap-6 py-8 md:grid-cols-12 md:gap-10 md:py-10 ${index === 0 ? "" : "border-t border-line"}`}
                >
                  <div className={plateLeft ? "md:col-span-6 md:col-start-7" : "md:col-span-6"}>
                    <h3 className="text-center font-serif text-4xl tracking-tight sm:text-5xl">
                      <Link href={productPath(project.slug)} className="hover:text-clay">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-muted">{project.summary}</p>
                    <Link
                      href={productPath(project.slug)}
                      className="mx-auto mt-4 flex h-8 w-fit items-center border border-ink px-3 text-[0.65rem] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper"
                    >
                      Learn more
                    </Link>
                  </div>
                  <div
                    className={
                      plateLeft
                        ? "md:col-span-5 md:col-start-1 md:row-start-1"
                        : "md:col-span-5 md:col-start-8"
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
