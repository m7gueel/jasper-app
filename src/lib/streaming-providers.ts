type JustWatchProvider = {
  clear_name: string;
  icon_url: string;
  slug: string;
};

export type StreamingProvider = {
  name: string;
  url?: string;
  logo?: string;
};

export type JustWatchOffer = {
  type: string;
  name: string;
  url?: string;
};

const STREAMING_PREFIXES = ["FLATRATE", "FREE", "ADS"];

function isStreamingOffer(type: string): boolean {
  const normalized = type.toUpperCase();
  return STREAMING_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}

function offerPriority(type: string): number {
  const normalized = type.toUpperCase();
  if (normalized.includes("FLATRATE") && normalized.includes("HD")) return 100;
  if (normalized.includes("FLATRATE") && normalized.includes("4K")) return 95;
  if (normalized.startsWith("FLATRATE")) return 80;
  if (normalized.startsWith("FREE")) return 60;
  if (normalized.startsWith("ADS")) return 50;
  return 0;
}

export function buildProviderIconUrl(iconUrl: string): string {
  return `https://images.justwatch.com${iconUrl.replace("{profile}", "s100")}`;
}

function normalizeOfferName(name: string): string {
  return name
    .replace(/\s+standard with ads$/i, "")
    .replace(/\s+with ads$/i, "")
    .replace(/\s+amazon channel$/i, "")
    .trim();
}

function findProviderForOffer(
  offerName: string,
  catalog: JustWatchProvider[]
): JustWatchProvider | null {
  const lower = offerName.toLowerCase();

  const contained = catalog.filter((provider) =>
    lower.includes(provider.clear_name.toLowerCase())
  );

  if (contained.length > 0) {
    return contained.sort((a, b) => a.clear_name.length - b.clear_name.length)[0];
  }

  const normalized = normalizeOfferName(offerName).toLowerCase();
  const fromNormalized = catalog.filter((provider) =>
    normalized.includes(provider.clear_name.toLowerCase())
  );

  if (fromNormalized.length > 0) {
    return fromNormalized.sort((a, b) => a.clear_name.length - b.clear_name.length)[0];
  }

  return (
    catalog.find((provider) => provider.clear_name.toLowerCase().includes(lower)) ??
    null
  );
}

function canonicalGroupKey(
  offerName: string,
  matched: JustWatchProvider | null
): string {
  if (matched) return matched.slug;
  return normalizeOfferName(offerName).toLowerCase().replace(/\s+/g, "-");
}

export async function getProviderCatalog(): Promise<JustWatchProvider[]> {
  try {
    const response = await fetch(
      "https://apis.justwatch.com/content/providers/locale/pt_BR",
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 86400 },
      }
    );
    if (!response.ok) return [];
    return (await response.json()) as JustWatchProvider[];
  } catch {
    return [];
  }
}

export function parseStreamingOffers(
  offers: JustWatchOffer[],
  catalog: JustWatchProvider[]
): StreamingProvider[] {
  const bySlug = new Map<
    string,
    { provider: StreamingProvider; priority: number }
  >();

  for (const offer of offers) {
    if (!offer.name || !isStreamingOffer(offer.type)) continue;

    const matched = findProviderForOffer(offer.name, catalog);
    const groupKey = canonicalGroupKey(offer.name, matched);
    const priority = offerPriority(offer.type);

    const provider: StreamingProvider = {
      name: matched?.clear_name ?? normalizeOfferName(offer.name),
      url: offer.url,
      logo: matched ? buildProviderIconUrl(matched.icon_url) : undefined,
    };

    const existing = bySlug.get(groupKey);
    if (!existing || priority > existing.priority) {
      bySlug.set(groupKey, { provider, priority });
    }
  }

  return [...bySlug.values()]
    .map((entry) => entry.provider)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export function providerFromName(
  name: string,
  catalog: JustWatchProvider[],
  url?: string
): StreamingProvider {
  const matched = findProviderForOffer(name, catalog);
  return {
    name: matched?.clear_name ?? name,
    url,
    logo: matched ? buildProviderIconUrl(matched.icon_url) : undefined,
  };
}
