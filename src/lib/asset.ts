// Préfixe les fichiers de /public avec le chemin du site (ex. /TEMPOWeb sur GitHub Pages).
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
