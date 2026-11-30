import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectPlate } from "@/components/ProjectPlate";
import { getProject, productPath, projects } from "@/lib/projects";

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
        <main id="content" className="px-5 pt-36 pb-24 text-muted md:px-10">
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
    <main id="content" className="px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
            {project.index}
            <span className="mx-2 text-line">/</span>
            {project.category}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">{project.summary}</p>
          <Link
            href="/"
            className="mt-10 inline-flex text-[0.72rem] uppercase tracking-[0.22em] text-ink hover:text-clay"
          >
            All products
          </Link>
        </div>
        <div className="lg:col-span-6">
          <ProjectPlate project={project} />
        </div>
      </div>

      <nav
        className="mx-auto mt-20 grid max-w-7xl gap-6 border-t border-line pt-8 sm:grid-cols-2"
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
          <Link href={productPath(next.slug)} className="group sm:text-right">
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
