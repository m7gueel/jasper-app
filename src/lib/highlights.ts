import { unstable_noStore as noStore } from "next/cache";
import { slugify } from "@/lib/slug";
import { siteConfig } from "@/lib/site-config";

export type TitleItem = {
  id: string | number;
  title: string;
  src: string;
  rating: string;
  slug: string;
  kind: "tv" | "movie";
};

const TVMAZE_WEB_SCHEDULE = "https://api.tvmaze.com/schedule/web?embed=show";
const FMDB_JUSTWATCH = "https://imdb.iamidiotareyoutoo.com/justwatch";

type TvmazeShow = {
  id: number;
  name: string;
  weight: number;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
};

type TvmazeScheduleItem = {
  _embedded?: {
    show?: TvmazeShow;
  };
};

type JustWatchItem = {
  id: string;
  type: string;
  title: string;
  jwRating?: number | null;
  tomatoMeter?: number | null;
  photo_url?: string[];
};

type JustWatchResponse = {
  ok?: boolean;
  description?: JustWatchItem[];
};

function formatTvmazeRating(average: number | null | undefined): string {
  if (!average || average <= 0) return "—";
  return `${(average / 2).toFixed(1)}/5`;
}

function formatJustWatchRating(item: JustWatchItem): string {
  if (item.jwRating && item.jwRating > 0) {
    return `${(item.jwRating * 5).toFixed(1)}/5`;
  }
  if (item.tomatoMeter && item.tomatoMeter > 0) {
    return `${(item.tomatoMeter / 20).toFixed(1)}/5`;
  }
  return "—";
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": siteConfig.userAgent,
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error("[highlights] Erro ao buscar:", url, response.status);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error("[highlights] Falha ao buscar:", url, error);
    return null;
  }
}

async function fetchStreamingHighlights(): Promise<TitleItem[]> {
  const data = await fetchJson<TvmazeScheduleItem[]>(TVMAZE_WEB_SCHEDULE);
  if (!data?.length) return [];

  const shows = new Map<number, TvmazeShow>();

  for (const entry of data) {
    const show = entry._embedded?.show;
    if (!show?.image?.medium || !show.name) continue;
    shows.set(show.id, show);
  }

  return [...shows.values()]
    .sort((a, b) => {
      const ratingDiff = (b.rating.average ?? 0) - (a.rating.average ?? 0);
      if (ratingDiff !== 0) return ratingDiff;
      return b.weight - a.weight;
    })
    .slice(0, 10)
    .map((show) => ({
      id: show.id,
      title: show.name,
      src: show.image!.medium,
      rating: formatTvmazeRating(show.rating.average),
      slug: slugify(show.name),
      kind: "tv" as const,
    }));
}

async function fetchJustWatchMovies(query: string): Promise<JustWatchItem[]> {
  const params = new URLSearchParams({ q: query, L: "pt_BR" });
  const data = await fetchJson<JustWatchResponse>(`${FMDB_JUSTWATCH}?${params}`);
  if (!data?.description?.length) return [];

  return data.description.filter(
    (item) => item.type === "MOVIE" && item.photo_url?.[0] && item.title
  );
}

async function fetchCinemaHighlights(): Promise<TitleItem[]> {
  const [currentYear, previousYear] = await Promise.all([
    fetchJustWatchMovies("2026"),
    fetchJustWatchMovies("2025"),
  ]);

  const movies = new Map<string, JustWatchItem>();

  for (const item of [...currentYear, ...previousYear]) {
    if (!movies.has(item.id)) {
      movies.set(item.id, item);
    }
  }

  return [...movies.values()]
    .sort((a, b) => (b.jwRating ?? 0) - (a.jwRating ?? 0))
    .slice(0, 10)
    .map((movie) => ({
      id: movie.id,
      title: movie.title,
      src: movie.photo_url![0],
      rating: formatJustWatchRating(movie),
      slug: slugify(movie.title),
      kind: "movie" as const,
    }));
}

export async function getWeeklyHighlights(): Promise<{
  streaming: TitleItem[];
  cinema: TitleItem[];
}> {
  noStore();

  const [streaming, cinema] = await Promise.all([
    fetchStreamingHighlights(),
    fetchCinemaHighlights(),
  ]);

  return { streaming, cinema };
}
