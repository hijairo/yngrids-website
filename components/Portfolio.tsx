import Link from "next/link";
import { ProjectPlate } from "@/components/ProjectPlate";
import { Reveal } from "@/components/Reveal";
import { productPath, projects } from "@/lib/projects";

export function Portfolio() {
  return (
    <section id="work" className="scroll-mt-24 px-5 pt-0 pb-14 md:scroll-mt-28 md:px-10 md:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8">
        {projects.map((project, index) => {
            const plateLeft = index % 2 === 1;
            return (
              <Reveal key={project.title}>
                <article className="group grid items-center gap-6 overflow-hidden rounded-sm border border-[#e7b4c4] bg-[#fde8ee] p-6 max-md:-mx-5 md:grid-cols-12 md:gap-10 md:p-8">
                  <div className={plateLeft ? "md:col-span-6 md:col-start-7" : "md:col-span-6"}>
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
                        ? "-mx-6 md:col-span-6 md:col-start-1 md:row-start-1 md:mx-0"
                        : "-mx-6 md:col-span-6 md:col-start-7 md:mx-0"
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
