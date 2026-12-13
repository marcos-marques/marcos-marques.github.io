import type { Article } from "../data/articles";

/** Tempo máximo de espera pelo feed durante o build. */
const DEFAULT_TIMEOUT_MS = 10_000;

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(value: string): string {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isNaN(n) ? match : String.fromCodePoint(n);
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

/** Conteúdo de uma tag, sem CDATA e com entidades decodificadas. */
function tagText(xml: string, tag: string): string | undefined {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  if (!match) return undefined;
  const raw = match[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return (cdata ? cdata[1] : decodeEntities(raw)).trim();
}

/** Remove parâmetros de rastreio (?source=rss-...) do link do Medium. */
function cleanUrl(url: string): string {
  const parsed = new URL(url);
  parsed.search = "";
  parsed.hash = "";
  return parsed.toString();
}

/** Data RFC 822 do feed → AAAA-MM-DD no fuso de São Paulo. */
function toIsoDate(pubDate: string): string | undefined {
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/**
 * Lê o RSS do Medium e devolve os artigos.
 * Respostas (comentários) também aparecem no feed, mas não têm <category>:
 * por isso só itens com ao menos uma tag são considerados artigos.
 */
export function parseMediumFeed(xml: string): Article[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const articles: Article[] = [];
  for (const item of items) {
    if (!/<category[\s>]/.test(item)) continue;
    const title = tagText(item, "title");
    const link = tagText(item, "link");
    const pubDate = tagText(item, "pubDate");
    const date = pubDate ? toIsoDate(pubDate) : undefined;
    if (!title || !link || !date) continue;
    articles.push({ title, url: cleanUrl(link), date, source: "Medium" });
  }
  return articles;
}

/** Junta duas listas sem repetir URLs (a primeira tem prioridade) e ordena por data decrescente. */
export function mergeArticles(primary: Article[], secondary: Article[]): Article[] {
  const key = (a: Article) => a.url.replace(/[?#].*$/, "").replace(/\/$/, "");
  const seen = new Set(primary.map(key));
  const merged = [...primary, ...secondary.filter((a) => !seen.has(key(a)))];
  return merged.sort((a, b) => b.date.localeCompare(a.date));
}

export interface FetchOptions {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

/** Busca e lê o feed. Lança erro se a resposta não for 200 ou não tiver artigos. */
export async function fetchMediumArticles(feedUrl: string, options: FetchOptions = {}): Promise<Article[]> {
  const { fetchImpl = fetch, timeoutMs = DEFAULT_TIMEOUT_MS } = options;
  const response = await fetchImpl(feedUrl, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { Accept: "application/rss+xml, application/xml" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const articles = parseMediumFeed(await response.text());
  if (articles.length === 0) throw new Error("feed sem artigos");
  return articles;
}

/**
 * Artigos exibidos no site: feed do Medium + lista manual (que guarda os
 * antigos, já que o feed só traz os mais recentes). Se o feed falhar,
 * usa só a lista manual, para não quebrar o build.
 */
export async function loadArticles(
  feedUrl: string,
  fallback: Article[],
  options: FetchOptions = {},
): Promise<Article[]> {
  try {
    return mergeArticles(await fetchMediumArticles(feedUrl, options), fallback);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[artigos] feed do Medium indisponível (${reason}); usando src/data/articles.ts`);
    return mergeArticles([], fallback);
  }
}
