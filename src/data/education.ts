// TODO: substituir por dados reais

export interface Education {
  course: string;
  institution: string;
  /** Período ou data de conclusão, como deve aparecer na página */
  period: string;
  description?: string;
}

export const education: Education[] = [
  {
    course: "Bacharelado em Exemplo",
    institution: "Universidade Exemplo",
    period: "2014 — 2017",
    description: "Texto de exemplo: substitua pelo resumo do curso.",
  },
  {
    course: "Especialização em Exemplo",
    institution: "Instituto Exemplo",
    period: "2019 — 2020",
    description: "Texto de exemplo: substitua pelo resumo do curso.",
  },
];
