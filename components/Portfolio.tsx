import Link from "next/link";
import { ProjectPlate } from "@/components/ProjectPlate";
import { Reveal } from "@/components/Reveal";
import { productPath, projects } from "@/lib/projects";

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line px-5 py-24 md:scroll-mt-28 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-muted">
              The products
            </p>
            <h2 className="mt-6 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              Six studies in material and measure.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            A short index of recent commissions. Each one began with a use, then a material.
          </p>
        </div>

        <div className="mt-16">
          {projects.map((project, index) => {
            const plateLeft = index % 2 === 1;
            return (
              <Reveal key={project.title}>
                <article className="group grid items-center gap-8 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
                  <div className={plateLeft ? "md:col-span-6 md:col-start-7" : "md:col-span-6"}>
                    <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                      {project.index}
                      <span className="mx-2 text-line">/</span>
                      {project.category}
                    </p>
                    <h3 className="mt-4 font-serif text-4xl tracking-tight transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transform-none sm:text-5xl">
                      <Link href={productPath(project.slug)} className="hover:text-clay">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{project.summary}</p>
                    <Link
                      href={productPath(project.slug)}
                      className="mt-6 inline-flex h-11 items-center border border-ink px-5 text-[0.72rem] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-ink hover:text-paper"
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
      </div>
    </section>
  );
}
