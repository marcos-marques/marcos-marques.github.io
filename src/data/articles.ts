// TODO: substituir por dados reais

export interface Article {
  title: string;
  url: string;
  /** Data de publicação no formato AAAA-MM-DD */
  date: string;
  /** Onde foi publicado (ex.: LinkedIn, Medium, dev.to) */
  source: string;
}

/** Mantenha em ordem decrescente de data (o teste unitário verifica). */
export const articles: Article[] = [
  { title: "Artigo de exemplo 3", url: "https://example.com/artigo-3", date: "2026-11-20", source: "Exemplo" },
  { title: "Artigo de exemplo 2", url: "https://example.com/artigo-2", date: "2026-09-05", source: "Exemplo" },
  { title: "Artigo de exemplo 1", url: "https://example.com/artigo-1", date: "2026-06-14", source: "Exemplo" },
];
