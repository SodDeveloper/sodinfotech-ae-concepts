import { brand } from "@/lib/content";
import { publicPath } from "@/lib/paths";

type Props = {
  variant?: "mark" | "wordmark";
  className?: string;
  invert?: boolean;
};

export function Logo({ variant = "wordmark", className = "", invert }: Props) {
  const src = variant === "mark" ? brand.logo.mark : brand.logo.wordmark;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={publicPath(src)}
      alt="SOD Infotech"
      className={`${className} ${invert ? "brightness-0 invert" : ""}`}
    />
  );
}
