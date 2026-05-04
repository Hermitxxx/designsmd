import GalleryPage from "@/components/GalleryPage";
import { getAllMdsCategories, getAllMdsDesigns } from "@/lib/md-catalog";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const initialStyle = params?.style || params?.category || "All";
  const designs = await getAllMdsDesigns();
  const categories = await getAllMdsCategories();
  return <GalleryPage designs={designs} initialStyle={initialStyle} categories={categories} />;
}
