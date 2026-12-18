/** Junta um caminho interno ao `base` do site (ex.: "/sobre" → "/portifolio/sobre"). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
