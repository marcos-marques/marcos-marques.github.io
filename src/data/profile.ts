// TODO: substituir por dados reais

export const profile = {
  firstName: "Marcos",
  lastName: "Marques",
  role: "Engenheiro de Software Sênior",
  avatar: { src: "/images/profile.webp", alt: "Foto de Marcos Marques" },
  bio:
    "Apaixonado por sistemas distribuídos, DX e código limpo. Construo produtos " +
    "que escalam — do backend ao browser.",
};

export const contact = {
  linkedin: { label: "linkedin.com/in/exemplo", href: "https://www.linkedin.com/in/exemplo" },
  website: { label: "marcos-marques.github.io", href: "https://marcos-marques.github.io" },
  /** E-mail montado no cliente (ofuscação simples contra scrapers). */
  emailParts: ["contato", "@", "example", ".com"],
};
