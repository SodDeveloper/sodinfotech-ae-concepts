import type { Metadata } from "next";
import { Concept3 } from "@/components/concept3/Concept3";

export const metadata: Metadata = {
  title: "Kinetic Minimal — SOD Infotech UAE",
  description:
    "Homepage concept 3: paper-and-ink type, Lenis, pinned SOD Raqam, Expert Medico and SOD EduPlus frames.",
};

export default function Page() {
  return <Concept3 />;
}
