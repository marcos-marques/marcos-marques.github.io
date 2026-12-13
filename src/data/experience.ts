export interface Job {
  title: string;
  company: string;
  /** Formato AAAA-MM */
  start: string;
  /** Formato AAAA-MM; null = cargo atual */
  end: string | null;
  /** Resumo opcional das atividades */
  description?: string;
}

export const experience: Job[] = [
  {
    title: "Principal Data Architect",
    company: "CI&T",
    start: "2025-08",
    end: null,
    description:
      "Arquitetura e liderança técnica de soluções de IA e plataformas de dados para grandes empresas, " +
      "em parceria com a AWS Professional Services. Três agentes de IA em produção para uma seguradora " +
      "de grande porte e plataforma de dados na AWS para um banco, reconhecida como case de sucesso da AWS.",
  },
  {
    title: "Master Data Specialist",
    company: "CI&T",
    start: "2023-01",
    end: "2025-07",
    description:
      "Arquiteto de Dados, líder técnico de ciência de dados e Head de Dados de uma unidade de negócio. " +
      "Data Warehouse em produção para um bureau de crédito e motor de matching aluno × vaga com " +
      "clusterização e LLM, que classificou mais de 800 mil alunos.",
  },
  {
    title: "Professor universitário",
    company: "UNICESUSC",
    start: "2022-08",
    end: "2024-01",
    description:
      "Programação Orientada a Objetos (Java), Programação em Linguagem Moderna (Python) e " +
      "Banco de Dados Relacionais e Não Relacionais.",
  },
  {
    title: "Senior Data Specialist",
    company: "CI&T",
    start: "2022-06",
    end: "2022-12",
    description:
      "Arquitetura de um Data Warehouse baseado em data marts de negócio para um bureau de crédito " +
      "de grande porte, com padrões de desenvolvimento, qualidade de dados e governança.",
  },
  {
    title: "Data Specialist",
    company: "CI&T",
    start: "2022-01",
    end: "2022-05",
    description:
      "Engenharia de dados: migração de dados analíticos entre provedores de nuvem e ingestão, " +
      "integração e qualidade de dados para um bureau de crédito.",
  },
  {
    title: "Data Scientist",
    company: "Dextra",
    start: "2020-10",
    end: "2021-12",
    description:
      "Estudo de inteligência de mercado para um escritório de marcas e patentes, com coleta " +
      "automatizada de dados, modelos preditivos, dashboards e um crawler em produção.",
  },
  {
    title: "Data Scientist",
    company: "Softplan",
    start: "2017-11",
    end: "2020-10",
    description:
      "Time de inovação: extração de informações e busca por similaridade sobre o Diário Oficial " +
      "de Santa Catarina, em produção, reduzindo tarefas de horas para minutos.",
  },
  {
    title: "Business Intelligence Analyst",
    company: "Softplan",
    start: "2017-03",
    end: "2017-10",
    description: "Projeto de BI completo para uma agência reguladora estadual, da integração aos dashboards.",
  },
  {
    title: "QA Analyst",
    company: "Softplan",
    start: "2014-08",
    end: "2017-03",
    description:
      "Nova versão do framework de testes automatizados com TDD e BDD, reduzindo a execução de " +
      "testes funcionais de dias para horas.",
  },
  {
    title: "Web Development Intern",
    company: "Vesta Incubator",
    start: "2013-11",
    end: "2014-08",
    description: "Manutenção de dashboards de métricas em JavaScript.",
  },
];
