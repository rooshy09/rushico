import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/projects/project-detail-page";
import { ProjectFoundationPage } from "@/components/projects/project-foundation-page";
import {
  getProjectBySlug,
  getProjectNeighbors,
  projects,
} from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | RushiCo",
      robots: { index: false, follow: false },
    };
  }

  const seo = project.detail?.seo;
  const title = seo?.title ?? `${project.name} | RushiCo`;
  const description = seo?.description ?? project.summary;
  const openGraphTitle = seo?.openGraphTitle ?? title;
  const openGraphDescription = seo?.openGraphDescription ?? description;

  return {
    title,
    description,
    openGraph: {
      title: openGraphTitle,
      description: openGraphDescription,
      type: "website",
      ...(seo?.openGraphImage
        ? { images: [{ url: seo.openGraphImage, alt: project.name }] }
        : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const neighbors = getProjectNeighbors(project.slug);

  if (!neighbors) {
    notFound();
  }

  if (project.detail) {
    return (
      <ProjectDetailPage
        project={project}
        detail={project.detail}
        previous={neighbors.previous}
        next={neighbors.next}
      />
    );
  }

  return (
    <ProjectFoundationPage
      project={project}
      previous={neighbors.previous}
      next={neighbors.next}
    />
  );
}
