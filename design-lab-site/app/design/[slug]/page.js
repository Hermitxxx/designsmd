import { notFound } from "next/navigation";
import DetailView from "@/components/DetailView";
import { getMarkdownHtml } from "@/lib/shiki";
import { getMarkdownResourcesByDirectory } from "@/lib/md-resources";
import { getAllMdsDesigns } from "@/lib/md-catalog";

export async function generateStaticParams() {
  const designs = await getAllMdsDesigns();
  return designs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const designs = await getAllMdsDesigns();
  const entry = designs.find((item) => item.slug === resolvedParams.slug);
  if (!entry) {
    return {
      title: "Design not found | DESIGN.md Directory",
      description: "Requested design entry could not be found."
    };
  }

  return {
    title: `${entry.name} DESIGN.md | DESIGN.md Directory`,
    description: entry.description,
    openGraph: {
      title: `${entry.name} DESIGN.md`,
      description: entry.description
    }
  };
}

export default async function DesignDetailPage({ params }) {
  const resolvedParams = await params;
  const designs = await getAllMdsDesigns();
  const entry = designs.find((item) => item.slug === resolvedParams.slug);
  if (!entry) {
    notFound();
  }

  const markdownHtml = await getMarkdownHtml(entry.markdownContent);
  const resources = await getMarkdownResourcesByDirectory(entry.categoryDir);
  const moreDesigns = designs
    .filter((item) => item.category === entry.category && item.slug !== entry.slug)
    .slice(0, 6);

  return <DetailView entry={entry} markdownHtml={markdownHtml} moreDesigns={moreDesigns} resources={resources} />;
}
