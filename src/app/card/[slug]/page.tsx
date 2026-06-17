import { notFound } from "next/navigation";
import TitleDetailView from "@/components/TitleDetailView";
import { getWeeklyHighlights } from "@/lib/highlights";
import { getMediaDetail, getMediaDetailByKind } from "@/lib/media-detail";
import { sitePageTitle } from "@/lib/site-config";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ type?: string; id?: string }>;
};

export default async function CardPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { type, id } = await searchParams;

  const kind = type === "movie" || type === "tv" ? type : undefined;

  const [media, highlights] = await Promise.all([
    kind ? getMediaDetailByKind(slug, kind, id) : getMediaDetail(slug),
    getWeeklyHighlights(),
  ]);

  if (!media) notFound();

  const pool = [...highlights.streaming, ...highlights.cinema];
  const recommendations = pool
    .filter((item) => !(item.slug === media.slug && item.kind === media.kind))
    .slice(0, 10);

  return (
    <TitleDetailView
      media={media}
      recommendations={recommendations}
      breadcrumbItems={[
        { label: "Página Inicial", href: "/" },
        { label: media.title },
      ]}
    />
  );
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { type, id } = await searchParams;
  const kind = type === "movie" || type === "tv" ? type : undefined;

  const media = kind
    ? await getMediaDetailByKind(slug, kind, id)
    : await getMediaDetail(slug);

  if (!media) return { title: sitePageTitle("Título não encontrado") };

  return {
    title: sitePageTitle(media.title),
    description: media.summary.slice(0, 160),
  };
}
