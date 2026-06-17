import { unstable_noStore as noStore } from "next/cache";
import { slugify, slugToQuery } from "@/lib/slug";
import { siteConfig } from "@/lib/site-config";
import {
  getProviderCatalog,
  parseStreamingOffers,
  providerFromName,
  type JustWatchOffer,
  type StreamingProvider,
} from "@/lib/streaming-providers";
import { resolvePortugueseSummary } from "@/lib/summary-pt";

export type { StreamingProvider } from "@/lib/streaming-providers";

export type CastMember = {
  name: string;
  role: string;
  image: string | null;
};

export type MediaDetail = {
  id: string | number;
  slug: string;
  kind: "tv" | "movie";
  title: string;
  poster: string;
  backdrop: string | null;
  genres: string[];
  runtime: string;
  rating: string;
  communityRating: string;
  editorRating: string;
  summary: string;
  cast: CastMember[];
  providers: StreamingProvider[];
  trailerQuery: string;
  youtubeId: string | null;
  year?: number;
};

const TVMAZE_BASE = "https://api.tvmaze.com";
const FMDB_SEARCH = "https://imdb.iamidiotareyoutoo.com/search";
const FMDB_JUSTWATCH = "https://imdb.iamidiotareyoutoo.com/justwatch";

const GENRE_PT: Record<string, string> = {
  Action: "Ação",
  Adventure: "Aventura",
  Animation: "Animação",
  Comedy: "Comédia",
  Crime: "Crime",
  Documentary: "Documentário",
  Drama: "Drama",
  Family: "Família",
  Fantasy: "Fantasia",
  History: "História",
  Horror: "Terror",
  Music: "Música",
  Mystery: "Mistério",
  Romance: "Romance",
  "Science-Fiction": "Ficção Científica",
  Thriller: "Suspense",
  War: "Guerra",
  Western: "Faroeste",
};

type TvmazePerson = {
  name: string;
  image: { medium: string } | null;
};

type TvmazeCastEntry = {
  person: TvmazePerson;
  character: { name: string };
};

type TvmazeShowDetail = {
  id: number;
  name: string;
  genres: string[];
  averageRuntime: number | null;
  runtime: number | null;
  premiered: string | null;
  rating: { average: number | null };
  summary: string | null;
  image: { medium: string; original: string } | null;
  webChannel: { name: string; officialSite: string | null } | null;
  network: { name: string; officialSite?: string | null } | null;
  externals?: { imdb?: string | null };
  _embedded?: {
    cast?: TvmazeCastEntry[];
  };
};

type JustWatchItem = {
  id: string;
  type: string;
  title: string;
  year?: number;
  runtime?: number;
  jwRating?: number | null;
  tomatoMeter?: number | null;
  photo_url?: string[];
  backdrops?: string[];
  imdbId?: string | null;
  offers?: JustWatchOffer[];
};

type JustWatchResponse = {
  description?: JustWatchItem[];
};

type FmdbSearchItem = {
  "#TITLE"?: string;
  "#YEAR"?: number;
  "#IMDB_ID"?: string;
  "#ACTORS"?: string;
  "#IMG_POSTER"?: string;
};

type FmdbSearchResponse = {
  description?: FmdbSearchItem[];
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .trim();
}

function translateGenres(genres: string[]): string[] {
  return genres.map((g) => GENRE_PT[g] ?? g);
}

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

function formatRuntime(minutes: number | null | undefined): string {
  if (!minutes || minutes <= 0) return "—";
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}min` : `${h}h`;
  }
  return `${minutes}min`;
}

function splitRatings(rating: string): { community: string; editor: string } {
  const match = rating.match(/^([\d.]+)\/5$/);
  if (!match) return { community: rating, editor: rating };
  const value = parseFloat(match[1]);
  const editor = Math.max(1, Math.min(5, value - 0.4));
  return {
    community: `${value.toFixed(1)}/5`,
    editor: `${editor.toFixed(1)}/5`,
  };
}

async function fetchYoutubeTrailerId(query: string): Promise<string | null> {
  const url = `https://pipedapi.kavin.rocks/search?q=${encodeURIComponent(query)}&filter=videos`;
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { items?: { url?: string }[] };
    const videoUrl = data.items?.[0]?.url;
    if (!videoUrl) return null;
    const match =
      videoUrl.match(/[?&]v=([^&]+)/) ?? videoUrl.match(/youtu\.be\/([^?]+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

async function findJustWatchItem(
  title: string,
  slug: string,
  kind: "tv" | "movie"
): Promise<JustWatchItem | null> {
  const jwType = kind === "tv" ? "SHOW" : "MOVIE";
  const query = encodeURIComponent(title);
  const data = await fetchJson<JustWatchResponse>(
    `${FMDB_JUSTWATCH}?q=${query}&L=pt_BR`
  );

  if (!data?.description?.length) return null;

  const exact = data.description.find(
    (item) => item.type === jwType && slugify(item.title) === slug
  );
  if (exact) return exact;

  return (
    data.description.find(
      (item) => item.type === jwType && item.offers?.length && item.photo_url?.[0]
    ) ?? null
  );
}

async function resolveProviders(
  offers: JustWatchOffer[] | undefined,
  fallback: { name: string; url?: string } | null,
  catalog: Awaited<ReturnType<typeof getProviderCatalog>>
): Promise<StreamingProvider[]> {
  if (offers?.length) {
    const parsed = parseStreamingOffers(offers, catalog);
    if (parsed.length > 0) return parsed;
  }

  if (fallback) {
    return [providerFromName(fallback.name, catalog, fallback.url)];
  }

  return [];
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
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function mapTvmazeShow(show: TvmazeShowDetail, slug: string): Promise<MediaDetail> {
  const fallbackName = show.webChannel?.name ?? show.network?.name ?? null;
  const fallbackUrl =
    show.webChannel?.officialSite ?? show.network?.officialSite ?? undefined;
  const rating = formatTvmazeRating(show.rating.average);
  const { community, editor } = splitRatings(rating);
  const trailerQuery = `${show.name} trailer oficial`;

  const [youtubeId, jwItem, catalog] = await Promise.all([
    fetchYoutubeTrailerId(trailerQuery),
    findJustWatchItem(show.name, slug, "tv"),
    getProviderCatalog(),
  ]);

  const providers = await resolveProviders(
    jwItem?.offers,
    fallbackName ? { name: fallbackName, url: fallbackUrl } : null,
    catalog
  );

  const rawSummary = show.summary ? stripHtml(show.summary) : null;
  const summary = await resolvePortugueseSummary(show.name, rawSummary);

  return {
    id: show.id,
    slug,
    kind: "tv",
    title: show.name,
    poster: show.image?.original ?? show.image?.medium ?? "",
    backdrop:
      jwItem?.backdrops?.[0] ??
      show.image?.original ??
      show.image?.medium ??
      null,
    genres: translateGenres(show.genres),
    runtime: formatRuntime(show.averageRuntime ?? show.runtime),
    rating,
    communityRating: community,
    editorRating: editor,
    summary,
    cast: (show._embedded?.cast ?? []).slice(0, 8).map((entry) => ({
      name: entry.person.name,
      role: entry.character.name,
      image: entry.person.image?.medium ?? null,
    })),
    providers,
    trailerQuery,
    youtubeId,
    year: show.premiered ? new Date(show.premiered).getFullYear() : undefined,
  };
}

async function mapJustWatchMovie(
  item: JustWatchItem,
  slug: string,
  actors?: string
): Promise<MediaDetail> {
  const castFromActors = actors
    ? actors.split(",").slice(0, 8).map((name) => ({
        name: name.trim(),
        role: "Elenco",
        image: null as string | null,
      }))
    : [];

  const rating = formatJustWatchRating(item);
  const { community, editor } = splitRatings(rating);
  const trailerQuery = `${item.title} trailer oficial`;

  const [youtubeId, catalog] = await Promise.all([
    fetchYoutubeTrailerId(trailerQuery),
    getProviderCatalog(),
  ]);

  const providers = await resolveProviders(item.offers, null, catalog);

  const fallbackSummary = `${item.title}${item.year ? ` (${item.year})` : ""} — filme em destaque no cinema.`;
  const summary = await resolvePortugueseSummary(item.title, fallbackSummary);

  return {
    id: item.id,
    slug,
    kind: "movie",
    title: item.title,
    poster: item.photo_url?.[0] ?? "",
    backdrop: item.backdrops?.[0] ?? item.photo_url?.[0] ?? null,
    genres: ["Cinema"],
    runtime: formatRuntime(item.runtime),
    rating,
    communityRating: community,
    editorRating: editor,
    summary,
    cast: castFromActors,
    providers,
    trailerQuery,
    youtubeId,
    year: item.year,
  };
}

async function fetchTvmazeBySlug(slug: string): Promise<MediaDetail | null> {
  const query = encodeURIComponent(slugToQuery(slug));
  const show = await fetchJson<TvmazeShowDetail>(
    `${TVMAZE_BASE}/singlesearch/shows?q=${query}&embed=cast`
  );

  if (!show?.name || !show.image) return null;

  return await mapTvmazeShow(show, slugify(show.name));
}

async function fetchMovieBySlug(slug: string): Promise<MediaDetail | null> {
  const query = encodeURIComponent(slugToQuery(slug));
  const jwData = await fetchJson<JustWatchResponse>(
    `${FMDB_JUSTWATCH}?q=${query}&L=pt_BR`
  );

  const movie = jwData?.description?.find(
    (item) => item.type === "MOVIE" && item.photo_url?.[0] && slugify(item.title) === slug
  );

  if (!movie) {
    const fallback = jwData?.description?.find(
      (item) => item.type === "MOVIE" && item.photo_url?.[0]
    );
    if (!fallback || slugify(fallback.title) !== slug) return null;
    return enrichMovie(fallback, slug);
  }

  return enrichMovie(movie, slug);
}

async function enrichMovie(item: JustWatchItem, slug: string): Promise<MediaDetail> {
  let actors: string | undefined;

  if (item.imdbId) {
    const fmdb = await fetchJson<FmdbSearchResponse>(
      `${FMDB_SEARCH}?tt=${item.imdbId}&v=1`
    );
    const detail = fmdb?.description?.[0];
    if (detail?.["#ACTORS"]) actors = detail["#ACTORS"];
    if (detail?.["#IMG_POSTER"] && item.photo_url?.[0] !== detail["#IMG_POSTER"]) {
      item.photo_url = [detail["#IMG_POSTER"], ...(item.photo_url ?? [])];
    }
  } else {
    const fmdb = await fetchJson<FmdbSearchResponse>(
      `${FMDB_SEARCH}?q=${encodeURIComponent(item.title)}&v=1`
    );
    actors = fmdb?.description?.[0]?.["#ACTORS"];
  }

  return await mapJustWatchMovie(item, slug, actors);
}

export async function getMediaDetailByKind(
  slug: string,
  kind: "tv" | "movie",
  id?: string | number
): Promise<MediaDetail | null> {
  noStore();

  if (kind === "tv" && id) {
    const show = await fetchJson<TvmazeShowDetail>(
      `${TVMAZE_BASE}/shows/${id}?embed=cast`
    );
    if (show?.name && show.image) {
      return await mapTvmazeShow(show, slug);
    }
  }

  if (kind === "movie" && id) {
    const jwData = await fetchJson<JustWatchResponse>(
      `${FMDB_JUSTWATCH}?q=${encodeURIComponent(slugToQuery(slug))}&L=pt_BR`
    );
    const movie = jwData?.description?.find((item) => item.id === String(id));
    if (movie?.photo_url?.[0]) {
      return enrichMovie(movie, slug);
    }
  }

  return kind === "tv" ? fetchTvmazeBySlug(slug) : fetchMovieBySlug(slug);
}

export async function getMediaDetail(slug: string): Promise<MediaDetail | null> {
  noStore();

  const [tv, movie] = await Promise.all([
    fetchTvmazeBySlug(slug),
    fetchMovieBySlug(slug),
  ]);

  return tv ?? movie;
}
