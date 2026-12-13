export interface Article {
  title: string;
  url: string;
  /** Data de publicação no formato AAAA-MM-DD */
  date: string;
  /** Onde foi publicado (ex.: Medium) */
  source: string;
}

/** Perfil com a lista completa de artigos. */
export const articlesProfile = {
  label: "Ver todos no Medium",
  href: "https://medium.com/@marcosrlmarques",
};

/**
 * Feed RSS lido no build. O site é reconstruído todo dia (GitHub Actions),
 * então artigos novos entram sozinhos.
 */
export const articlesFeedUrl = "https://medium.com/feed/@marcosrlmarques";

/**
 * Lista de reserva: usada se o feed falhar e para manter artigos antigos que
 * saírem do feed (o Medium só publica os mais recentes). Não é preciso
 * acrescentar artigos novos aqui.
 * Mantenha em ordem decrescente de data (o teste unitário verifica).
 */
export const articles: Article[] = [
  {
    title: "Agentes de IA nas empresas: quando fazem sentido?",
    url: "https://medium.com/@marcosrlmarques/agentes-de-ia-nas-empresas-quando-fazem-sentido-24179e28f239",
    date: "2026-12-12",
    source: "Medium",
  },
];
