import Link from "next/link";
import { ProjectPlate } from "@/components/ProjectPlate";
import { Reveal } from "@/components/Reveal";
import { formatPrice, productPath, projects } from "@/lib/projects";

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-24 px-5 pt-0 pb-14 md:scroll-mt-28 md:px-10 md:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8">
        {projects.map((project, index) => {
            const plateLeft = index % 2 === 1;
            return (
              <Reveal key={project.title}>
                <article className="group grid items-center gap-3 overflow-hidden rounded-sm border border-[#e7b4c4] bg-[#fde8ee] p-6 max-md:pb-2 max-md:-mx-5 md:grid-cols-12 md:gap-10 md:p-8">
                  <div className={plateLeft ? "md:col-span-4 md:col-start-9" : "md:col-span-4"}>
                    <h3 className="text-center font-script text-4xl sm:text-5xl">
                      <Link href={productPath(project.slug)} className="script-mark text-muted hover:text-clay">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-muted md:max-w-xs">{project.summary}</p>
                    <div className="mt-2.5 flex flex-col items-center">
                      <span className="flex size-16 items-center justify-center rounded-full bg-[rgba(255,253,248,0.42)] text-sm text-ink">
                        {formatPrice(project.price)}
                      </span>
                      {project.priceNote ? (
                        <p className="mt-1 text-center text-xs text-muted">{project.priceNote}</p>
                      ) : null}
                    </div>
                  </div>
                  <div
                    className={
                      plateLeft
                        ? "-mx-6 md:col-span-8 md:col-start-1 md:row-start-1 md:mx-0"
                        : "-mx-6 md:col-span-8 md:col-start-5 md:mx-0"
                    }
                  >
                    <Link href={productPath(project.slug)} className="group/plate relative block">
                      <ProjectPlate project={project} fill enlargeOnHover />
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
