import type { Metadata } from "next";
import PublicCollection from "@/app/public-collection";

export const dynamic = "force-dynamic";
const title = "Investigación — MEDYNA";
const description = "Inteligencia artificial, sistemas geoespaciales, neurocognición y tecnologías habilitadoras en el archivo público de MEDYNA.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/research" }, openGraph: { title, description, url: "https://xmedyna.com/research", images: [] }, twitter: { title, description, images: [] } };

export default function ResearchPage() {
  return <PublicCollection type="research" eyebrow="Investigación" title="Comprender antes de construir." description="Arcanya, MORZ y EIDRA articulan líneas de inteligencia artificial, análisis geoespacial, neurocognición, sonido y biosignales." empty="El archivo crecerá con avances verificados de cada línea." />;
}
