import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductZoom } from "@/components/ProductZoom";
import { ProjectPlate } from "@/components/ProjectPlate";
import { formatPrice, getProject, productPath, projects } from "@/lib/projects";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Product" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main id="content" className="px-5 pt-24 pb-6 text-muted md:px-10 md:pt-28 md:pb-8">
          Loading
        </main>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <main id="content" className="px-5 pt-24 pb-6 md:px-10 md:pt-28 md:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 rounded-sm border border-[#e7b4c4] bg-[#fde8ee] p-6 md:gap-8 md:p-8">
        <div className="w-full text-center">
          <h1 className="script-mark font-script text-5xl text-muted sm:text-6xl md:text-7xl">
            {project.title}
          </h1>
          <p className="mx-auto mt-8 max-w-md text-center text-base leading-relaxed text-muted md:text-lg">{project.summary}</p>
        </div>
        <div className="grid w-full items-center gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-16">
          <ProductZoom image={project.image} alt={project.title}>
            <ProjectPlate project={project} />
          </ProductZoom>
          <div className="w-full">
            <ul className="mx-auto w-full max-w-md list-disc space-y-4 pl-5 text-base leading-relaxed text-muted marker:text-clay md:mx-0 md:text-lg">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-2.5 flex flex-col items-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-[rgba(255,253,248,0.42)] text-sm text-ink">
                {formatPrice(project.price)}
              </span>
              {project.priceNote ? (
                <p className="mt-1 text-center text-xs text-muted">{project.priceNote}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <nav
        className="mx-auto mt-6 grid max-w-7xl grid-cols-2 gap-6 border-t border-line pt-4"
        aria-label="More products"
      >
        {previous ? (
          <Link href={productPath(previous.slug)} className="group">
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Previous</p>
            <p className="mt-2 font-serif text-2xl tracking-tight text-ink transition-colors group-hover:text-clay">
              {previous.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={productPath(next.slug)} className="group text-right">
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Next</p>
            <p className="mt-2 font-serif text-2xl tracking-tight text-ink transition-colors group-hover:text-clay">
              {next.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}
