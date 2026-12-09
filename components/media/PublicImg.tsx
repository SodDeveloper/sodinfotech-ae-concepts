import type { ImgHTMLAttributes } from "react";
import { publicPath } from "@/lib/paths";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
};

export function PublicImg({ src, alt = "", ...rest }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={publicPath(src)} alt={alt} {...rest} />;
}
