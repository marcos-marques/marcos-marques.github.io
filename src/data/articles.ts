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

/** Mantenha em ordem decrescente de data (o teste unitário verifica). */
export const articles: Article[] = [
  {
    title: "Agentes de IA nas empresas: quando fazem sentido?",
    url: "https://medium.com/@marcosrlmarques/agentes-de-ia-nas-empresas-quando-fazem-sentido-24179e28f239",
    date: "2026-12-12",
    source: "Medium",
  },
];
