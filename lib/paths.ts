/** GitHub Pages project path. Must match next.config basePath / assetPrefix. */
export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ?? "/sodinfotech-ae-concepts";

/**
 * Prefix a file in `public/` so it resolves under the GitHub Pages basePath.
 * Absolute http(s) URLs are left alone. Paths without a leading slash get one.
 */
export function publicPath(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

const FONT_FACES: Array<[family: string, weight: number, file: string]> = [
  ["Clash Display", 500, "clash-display-500.woff2"],
  ["Clash Display", 600, "clash-display-600.woff2"],
  ["Clash Display", 700, "clash-display-700.woff2"],
  ["Switzer", 400, "switzer-400.woff2"],
  ["Switzer", 500, "switzer-500.woff2"],
  ["Switzer", 600, "switzer-600.woff2"],
  ["Switzer", 700, "switzer-700.woff2"],
  ["Satoshi", 400, "satoshi-400.woff2"],
  ["Satoshi", 500, "satoshi-500.woff2"],
  ["Satoshi", 700, "satoshi-700.woff2"],
];

export function fontFaceCss(): string {
  return FONT_FACES.map(
    ([family, weight, file]) =>
      `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url('${publicPath(`/fonts/${file}`)}') format('woff2')}`,
  ).join("");
}
