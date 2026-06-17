const UNAVAILABLE = "Sinopse indisponível no momento.";
const FETCH_TIMEOUT_MS = 8000;

type WikipediaSearchResponse = {
  query?: {
    pages?: Record<
      string,
      {
        title?: string;
        extract?: string;
      }
    >;
  };
};

type MyMemoryResponse = {
  responseData?: {
    translatedText?: string;
  };
  responseStatus?: number;
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .trim();
}

export function isLikelyPortuguese(text: string): boolean {
  return /[ãõçáàâêôíú]|(?:\b(não|uma|são|dos|das|pelo|filme|série|também|através|quando|sobre|entre|desde)\b)/i.test(
    text
  );
}

async function fetchWithTimeout(url: string): Promise<Response | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    });

    clearTimeout(timeout);
    return response.ok ? response : null;
  } catch {
    return null;
  }
}

async function fetchWikipediaPtSummary(title: string): Promise<string | null> {
  const url =
    "https://pt.wikipedia.org/w/api.php?" +
    new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: title,
      gsrlimit: "1",
      prop: "extracts",
      exintro: "1",
      explaintext: "1",
      format: "json",
      origin: "*",
    }).toString();

  const response = await fetchWithTimeout(url);
  if (!response) return null;

  const data = (await response.json()) as WikipediaSearchResponse;
  const pages = data.query?.pages;
  if (!pages) return null;

  const page = Object.values(pages)[0];
  const extract = page?.extract ? stripHtml(page.extract) : "";
  if (extract.length < 40) return null;

  return extract;
}

function splitForTranslation(text: string, maxLength = 420): string[] {
  if (text.length <= maxLength) return [text];

  const chunks: string[] = [];
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [text];
  let buffer = "";

  for (const sentence of sentences) {
    const next = buffer ? `${buffer} ${sentence.trim()}` : sentence.trim();
    if (next.length > maxLength && buffer) {
      chunks.push(buffer.trim());
      buffer = sentence.trim();
    } else {
      buffer = next;
    }
  }

  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks.length > 0 ? chunks : [text];
}

async function translateChunk(text: string): Promise<string | null> {
  const url =
    "https://api.mymemory.translated.net/get?" +
    new URLSearchParams({
      q: text,
      langpair: "en|pt-BR",
    }).toString();

  const response = await fetchWithTimeout(url);
  if (!response) return null;

  const data = (await response.json()) as MyMemoryResponse;
  if (data.responseStatus !== 200) return null;

  const translated = data.responseData?.translatedText?.trim();
  if (!translated) return null;

  return translated;
}

async function translateEnToPt(text: string): Promise<string | null> {
  const chunks = splitForTranslation(text);
  const translated: string[] = [];

  for (const chunk of chunks) {
    const part = await translateChunk(chunk);
    if (!part) return null;
    translated.push(part);
  }

  return translated.join(" ").trim();
}

export async function resolvePortugueseSummary(
  title: string,
  rawSummary?: string | null
): Promise<string> {
  const cleaned = rawSummary?.trim();

  if (cleaned && isLikelyPortuguese(cleaned)) {
    return cleaned;
  }

  const wikiSummary = await fetchWikipediaPtSummary(title);
  if (wikiSummary) return wikiSummary;

  if (cleaned) {
    const translated = await translateEnToPt(cleaned);
    if (translated) return translated;
  }

  return cleaned || UNAVAILABLE;
}
