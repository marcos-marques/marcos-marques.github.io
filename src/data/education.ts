export interface Education {
  course: string;
  institution: string;
  /** Período ou data de conclusão, como deve aparecer na página */
  period: string;
  description?: string;
}

export const education: Education[] = [
  {
    course: "MBA em Ciência de Dados (Big Data)",
    institution: "IGTI",
    period: "2017 — 2018",
  },
  {
    course: "Pós-graduação em Engenharia e Projetos de Software",
    institution: "Universidade do Sul de Santa Catarina",
    period: "2015 — 2016",
  },
  {
    course: "Bacharelado em Ciência da Computação",
    institution: "Universidade Paulista",
    period: "2010 — 2014",
  },
];
