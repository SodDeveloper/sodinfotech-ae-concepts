import type { Metadata } from "next";
import { Concept1 } from "@/components/concept1/Concept1";

export const metadata: Metadata = {
  title: "Digital Core — SOD Infotech UAE",
  description:
    "Homepage concept 1: warehouse-lit 3D ERP lattice, circuit board, SOD Raqam, Expert Medico and SOD EduPlus.",
};

export default function Page() {
  return <Concept1 />;
}
