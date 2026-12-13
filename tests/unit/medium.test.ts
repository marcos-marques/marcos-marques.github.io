import { readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import type { Article } from "../../src/data/articles";
import { loadArticles, mergeArticles, parseMediumFeed } from "../../src/lib/medium";

const feed = readFileSync(new URL("./fixtures/medium-feed.xml", import.meta.url), "utf8");

const fallback: Article[] = [
  {
    title: "Agentes de IA nas empresas: quando fazem sentido?",
    url: "https://medium.com/@marcosrlmarques/agentes-de-ia-nas-empresas-quando-fazem-sentido-24179e28f239",
    date: "2026-12-12",
    source: "Medium",
  },
  { title: "Artigo antigo", url: "https://medium.com/@marcosrlmarques/antigo-ccc333", date: "2025-01-10", source: "Medium" },
];

const okFetch = (body: string, status = 200) =>
  vi.fn(async () => new Response(body, { status })) as unknown as typeof fetch;

describe("parseMediumFeed", () => {
  const articles = parseMediumFeed(feed);

  it("lê só artigos (ignora respostas, que não têm tags)", () => {
    expect(articles.map((a) => a.title)).toEqual([
      "Dados & IA: um guia",
      "Agentes de IA nas empresas: quando fazem sentido?",
    ]);
  });

  it("remove o ?source= do link", () => {
    expect(articles[0].url).toBe("https://medium.com/@marcosrlmarques/dados-ia-um-guia-aaa111");
  });

  it("converte a data para AAAA-MM-DD no fuso de São Paulo", () => {
    // 13/12 01:30 UTC = 12/12 22:30 em São Paulo
    expect(articles[0].date).toBe("2026-12-12");
    expect(articles[0].source).toBe("Medium");
  });
});

describe("mergeArticles", () => {
  it("não repete URLs e ordena por data decrescente", () => {
    const merged = mergeArticles(parseMediumFeed(feed), fallback);
    expect(merged).toHaveLength(3);
    expect(merged.at(-1)?.title).toBe("Artigo antigo");
    for (let i = 0; i < merged.length - 1; i++) expect(merged[i].date >= merged[i + 1].date).toBe(true);
  });
});

describe("loadArticles", () => {
  it("usa o feed quando ele responde", async () => {
    const result = await loadArticles("https://feed", fallback, { fetchImpl: okFetch(feed) });
    expect(result.map((a) => a.title)).toContain("Dados & IA: um guia");
  });

  it("cai para a lista manual se o feed falhar", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const failing = vi.fn(async () => {
      throw new Error("rede");
    }) as unknown as typeof fetch;
    expect(await loadArticles("https://feed", fallback, { fetchImpl: failing })).toEqual(fallback);
    expect(await loadArticles("https://feed", fallback, { fetchImpl: okFetch("", 403) })).toEqual(fallback);
    expect(await loadArticles("https://feed", fallback, { fetchImpl: okFetch("<rss></rss>") })).toEqual(fallback);
    expect(warn).toHaveBeenCalledTimes(3);
    warn.mockRestore();
  });
});
