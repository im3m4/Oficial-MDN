import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos — MEDYNA",
  description: "Tecnología, inteligencia, investigación y proyectos del ecosistema MEDYNA.",
  alternates: { canonical: "/proyectos" },
};

const sections = [
  { index: "00", name: "ARCANYA", detail: "Plataforma multimodelo de inteligencia artificial. Producto activo.", href: "https://arcanya.vercel.app" },
  { index: "01", name: "MORZ", detail: "Inteligencia geoespacial, fuentes abiertas y sistemas de análisis. En desarrollo.", href: "/research" },
  { index: "02", name: "EIDRA", detail: "Neurocognición, psicología, sonido, biosignales y bioelectromagnetismo. Línea de investigación.", href: "/research" },
  { index: "03", name: "AZTRA", detail: "Investigación y orientación estratégica. Convocatoria inicial abierta.", href: "/aztra" },
  { index: "04", name: "state", detail: "Documentación y contraste de decisiones.", href: "/state" },
  { index: "05", name: "Investigación", detail: "Líneas de estudio y hallazgos que MEDYNA decide publicar.", href: "/research" },
  { index: "06", name: "Oportunidades", detail: "Convocatorias, talento y capacidades que buscamos.", href: "/opportunities" },
];

export default function ProjectsPage() {
  return (
    <main className="route-page archive-page projects-page">
      <header className="route-header"><a className="brand" href="https://xmedyna.com/">MEDYNA</a><nav aria-label="Navegación secundaria"><a href="/archivo">Archivo</a><span>Proyectos</span></nav></header>
      <section className="archive-heading">
        <p className="section-label">MEDYNA / Proyectos</p>
        <h1>Del criterio<br />a la acción.</h1>
        <p>El ecosistema tecnológico y de investigación que MEDYNA desarrolla, junto con sus etapas públicas.</p>
      </section>
      <nav className="archive-list" aria-label="Áreas de proyectos">
        {sections.map(section => <a href={section.href} key={section.index}><span>{section.index}</span><h2>{section.name}</h2><p>{section.detail}</p><strong aria-hidden="true">↗</strong></a>)}
      </nav>
      <footer><a className="brand" href="https://xmedyna.com/">MEDYNA</a><p><a href="/contact">Contacto institucional</a></p><p>© {new Date().getFullYear()}</p></footer>
    </main>
  );
}
